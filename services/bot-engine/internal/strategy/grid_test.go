package strategy

import (
	"testing"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/events"
)

func TestEvaluateGridProducesDecision(t *testing.T) {
	tests := []struct {
		name       string
		cfg        domain.GridConfig
		tick       events.MarketTick
		wantSide   string
		wantResult bool
	}{
		{
			name: "buy decision at lower level",
			cfg: domain.GridConfig{
				Symbol:       "BTCUSDT",
				LowerPrice:   40000,
				UpperPrice:   50000,
				GridLevels:   6,
				QuotePerGrid: 20,
			},
			tick:       events.MarketTick{Symbol: "BTCUSDT", Price: 42000},
			wantSide:   "BUY",
			wantResult: true,
		},
		{
			name: "sell decision near upper level",
			cfg: domain.GridConfig{
				Symbol:       "BTCUSDT",
				LowerPrice:   40000,
				UpperPrice:   50000,
				GridLevels:   6,
				QuotePerGrid: 20,
			},
			tick:       events.MarketTick{Symbol: "BTCUSDT", Price: 49000},
			wantSide:   "SELL",
			wantResult: true,
		},
		{
			name: "invalid grid config",
			cfg: domain.GridConfig{
				Symbol:       "BTCUSDT",
				LowerPrice:   50000,
				UpperPrice:   40000,
				GridLevels:   6,
				QuotePerGrid: 20,
			},
			tick:       events.MarketTick{Symbol: "BTCUSDT", Price: 49000},
			wantResult: false,
		},
	}

	for _, tt := range tests {
		tt := tt
		t.Run(tt.name, func(t *testing.T) {
			decision, ok := EvaluateGrid(tt.cfg, tt.tick)
			if ok != tt.wantResult {
				t.Fatalf("got decision=%v, want=%v", ok, tt.wantResult)
			}
			if !ok {
				return
			}
			if decision.Qty <= 0 {
				t.Fatalf("expected positive quantity")
			}
			if tt.wantSide != "" && decision.Side != tt.wantSide {
				t.Fatalf("got side=%s, want=%s", decision.Side, tt.wantSide)
			}
		})
	}
}
