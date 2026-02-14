package engine

import (
	"context"
	"hash/fnv"
	"sync"
	"time"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/events"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/risk"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/store"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/strategy"
)

// Engine consumes market ticks and produces simulated orders.
type Engine struct {
	store  store.BotStore
	guard  *risk.Guard
	ticks  []chan events.MarketTick
	orders []events.SimOrder

	mu sync.Mutex

	stateMu   sync.Mutex
	dcaStates map[string]strategy.DCAState
}

// NewEngine creates a new strategy engine with a symbol-partitioned worker pool.
func NewEngine(botStore store.BotStore, guard *risk.Guard, partitions int) *Engine {
	if partitions < 1 {
		partitions = 1
	}
	channels := make([]chan events.MarketTick, partitions)
	for i := 0; i < partitions; i++ {
		channels[i] = make(chan events.MarketTick, 1024)
	}
	return &Engine{
		store:     botStore,
		guard:     guard,
		ticks:     channels,
		dcaStates: map[string]strategy.DCAState{},
	}
}

// Start runs one worker per partition until the context is canceled.
func (e *Engine) Start(ctx context.Context) {
	for _, ch := range e.ticks {
		go e.runPartition(ctx, ch)
	}
}

// PublishTick routes a tick to its symbol partition.
// When the partition queue is full, the oldest queued tick is evicted to keep latency bounded.
func (e *Engine) PublishTick(tick events.MarketTick) {
	idx := hashPartition(tick.Symbol, len(e.ticks))
	ch := e.ticks[idx]
	select {
	case ch <- tick:
	default:
		select {
		case <-ch:
		default:
		}
		ch <- tick
	}
}

// DrainOrders returns and clears all generated simulated orders.
func (e *Engine) DrainOrders() []events.SimOrder {
	e.mu.Lock()
	defer e.mu.Unlock()
	out := make([]events.SimOrder, len(e.orders))
	copy(out, e.orders)
	e.orders = e.orders[:0]
	return out
}

func (e *Engine) runPartition(ctx context.Context, ch <-chan events.MarketTick) {
	for {
		select {
		case <-ctx.Done():
			return
		case tick := <-ch:
			e.handleTick(tick)
		}
	}
}

func (e *Engine) handleTick(tick events.MarketTick) {
	bots := e.store.ListBySymbol(tick.Symbol)
	for _, bot := range bots {
		if bot.Status != domain.BotStatusRunning {
			continue
		}

		switch bot.Kind {
		case domain.BotKindGrid:
			cfg, ok := bot.Config.(domain.GridConfig)
			if !ok {
				continue
			}
			decision, decided := strategy.EvaluateGrid(cfg, tick)
			if !decided {
				continue
			}
			e.emitOrder(bot.ID, tick.Symbol, decision.Side, decision.Price, decision.Qty, decision.Reason)
		case domain.BotKindDCA:
			cfg, ok := bot.Config.(domain.DCAConfig)
			if !ok {
				continue
			}
			e.stateMu.Lock()
			state := e.dcaStates[bot.ID]
			e.stateMu.Unlock()
			decision, nextState, decided := strategy.EvaluateDCA(cfg, state, tick)
			if !decided {
				continue
			}
			e.stateMu.Lock()
			e.dcaStates[bot.ID] = nextState
			e.stateMu.Unlock()
			e.emitOrder(bot.ID, tick.Symbol, decision.Side, decision.Price, decision.Qty, decision.Reason)
		}
	}
}

func (e *Engine) emitOrder(botID, symbol, side string, price, qty float64, reason string) {
	quoteValue := price * qty
	if !e.guard.Allow(quoteValue) {
		return
	}

	e.mu.Lock()
	defer e.mu.Unlock()
	e.orders = append(e.orders, events.SimOrder{
		ID:        botID + "-" + time.Now().Format("150405.000"),
		BotID:     botID,
		Symbol:    symbol,
		Side:      side,
		Price:     price,
		Qty:       qty,
		Reason:    reason,
		Timestamp: time.Now().UnixMilli(),
	})
}

func hashPartition(key string, partitions int) int {
	h := fnv.New32a()
	_, _ = h.Write([]byte(key))
	return int(h.Sum32()) % partitions
}
