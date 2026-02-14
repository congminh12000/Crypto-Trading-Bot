package strategy

import (
	"math"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/events"
)

// GridDecision describes the side/size output of a grid strategy evaluation.
type GridDecision struct {
	Side   string
	Qty    float64
	Price  float64
	Reason string
}

// EvaluateGrid evaluates one market tick against a grid config and returns at most one decision.
func EvaluateGrid(cfg domain.GridConfig, tick events.MarketTick) (GridDecision, bool) {
	if cfg.GridLevels < 2 || cfg.LowerPrice <= 0 || cfg.UpperPrice <= cfg.LowerPrice {
		return GridDecision{}, false
	}

	step := (cfg.UpperPrice - cfg.LowerPrice) / float64(cfg.GridLevels-1)
	if step <= 0 {
		return GridDecision{}, false
	}

	levelIndex := math.Floor((tick.Price - cfg.LowerPrice) / step)
	levelPrice := cfg.LowerPrice + levelIndex*step
	if levelPrice < cfg.LowerPrice || levelPrice > cfg.UpperPrice {
		return GridDecision{}, false
	}

	qty := cfg.QuotePerGrid / tick.Price
	if qty <= 0 {
		return GridDecision{}, false
	}

	if tick.Price <= levelPrice {
		return GridDecision{
			Side:   "BUY",
			Qty:    qty,
			Price:  tick.Price,
			Reason: "grid_rebalance_buy",
		}, true
	}

	return GridDecision{
		Side:   "SELL",
		Qty:    qty,
		Price:  tick.Price,
		Reason: "grid_rebalance_sell",
	}, true
}
