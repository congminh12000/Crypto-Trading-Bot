package main

import (
	"context"
	"log"
	"time"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/engine"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/events"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/risk"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/store"
)

func main() {
	ctx := context.Background()

	botStore := store.NewMemoryBotStore()
	eng := engine.NewEngine(
		botStore,
		risk.NewGuard(10_000, 500_000),
		4,
	)

	if err := botStore.Upsert(domain.Bot{
		ID:     "bot-grid-1",
		UserID: "usr-demo",
		Kind:   domain.BotKindGrid,
		Status: domain.BotStatusRunning,
		Config: domain.GridConfig{
			Symbol:       "BTCUSDT",
			LowerPrice:   45000,
			UpperPrice:   51000,
			GridLevels:   8,
			QuotePerGrid: 30,
		},
	}); err != nil {
		log.Fatalf("seed grid bot: %v", err)
	}

	if err := botStore.Upsert(domain.Bot{
		ID:     "bot-dca-1",
		UserID: "usr-demo",
		Kind:   domain.BotKindDCA,
		Status: domain.BotStatusRunning,
		Config: domain.DCAConfig{
			Symbol:            "ETHUSDT",
			BaseOrderQuote:    50,
			SafetyOrderQuote:  30,
			MaxSafetyOrders:   5,
			PriceDeviationPct: 1.5,
			VolumeScale:       1.2,
			StepScale:         1.0,
			TakeProfitPct:     1.0,
		},
	}); err != nil {
		log.Fatalf("seed dca bot: %v", err)
	}

	go eng.Start(ctx)

	ticks := []events.MarketTick{
		{Symbol: "BTCUSDT", Price: 48200, Timestamp: time.Now().UnixMilli()},
		{Symbol: "ETHUSDT", Price: 2560, Timestamp: time.Now().UnixMilli()},
		{Symbol: "BTCUSDT", Price: 47350, Timestamp: time.Now().UnixMilli()},
		{Symbol: "ETHUSDT", Price: 2520, Timestamp: time.Now().UnixMilli()},
	}

	for _, tick := range ticks {
		eng.PublishTick(tick)
	}

	time.Sleep(1 * time.Second)

	orders := eng.DrainOrders()
	log.Printf("generated_orders=%d", len(orders))
	for _, order := range orders {
		log.Printf("order bot=%s symbol=%s side=%s price=%.2f qty=%.6f reason=%s", order.BotID, order.Symbol, order.Side, order.Price, order.Qty, order.Reason)
	}
}
