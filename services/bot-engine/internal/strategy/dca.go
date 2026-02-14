package strategy

import (
	"math"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/events"
)

// DCAState persists incremental strategy state between ticks.
type DCAState struct {
	EntryPrice        float64
	ExecutedSafetyCnt int
}

// DCADecision describes the side/size output of a DCA strategy evaluation.
type DCADecision struct {
	Side   string
	Qty    float64
	Price  float64
	Reason string
}

// EvaluateDCA evaluates one market tick against a DCA config and previous state.
func EvaluateDCA(cfg domain.DCAConfig, state DCAState, tick events.MarketTick) (DCADecision, DCAState, bool) {
	if cfg.BaseOrderQuote <= 0 || cfg.SafetyOrderQuote <= 0 || cfg.MaxSafetyOrders < 0 {
		return DCADecision{}, state, false
	}
	if tick.Price <= 0 {
		return DCADecision{}, state, false
	}

	if state.EntryPrice == 0 {
		qty := cfg.BaseOrderQuote / tick.Price
		nextState := state
		nextState.EntryPrice = tick.Price
		return DCADecision{
			Side:   "BUY",
			Qty:    qty,
			Price:  tick.Price,
			Reason: "dca_base_order",
		}, nextState, true
	}

	if state.ExecutedSafetyCnt >= cfg.MaxSafetyOrders {
		return DCADecision{}, state, false
	}

	deviation := (state.EntryPrice - tick.Price) / state.EntryPrice * 100
	needed := cfg.PriceDeviationPct * math.Pow(cfg.StepScale, float64(state.ExecutedSafetyCnt))
	if deviation < needed {
		return DCADecision{}, state, false
	}

	quote := cfg.SafetyOrderQuote * math.Pow(cfg.VolumeScale, float64(state.ExecutedSafetyCnt))
	qty := quote / tick.Price
	nextState := state
	nextState.ExecutedSafetyCnt++

	return DCADecision{
		Side:   "BUY",
		Qty:    qty,
		Price:  tick.Price,
		Reason: "dca_safety_order",
	}, nextState, true
}
