package strategy

import (
	"testing"

	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/domain"
	"github.com/minhphan/crypto-trading-bot/services/bot-engine/internal/events"
)

func TestEvaluateDCA_BaseThenSafety(t *testing.T) {
	tests := []struct {
		name             string
		state            DCAState
		tick             events.MarketTick
		wantResult       bool
		wantReason       string
		wantSafetyIncrBy int
	}{
		{
			name:             "first tick creates base order",
			state:            DCAState{},
			tick:             events.MarketTick{Symbol: "ETHUSDT", Price: 2500},
			wantResult:       true,
			wantReason:       "dca_base_order",
			wantSafetyIncrBy: 0,
		},
		{
			name: "safety order when deviation reached",
			state: DCAState{
				EntryPrice:        2500,
				ExecutedSafetyCnt: 0,
			},
			tick:             events.MarketTick{Symbol: "ETHUSDT", Price: 2450},
			wantResult:       true,
			wantReason:       "dca_safety_order",
			wantSafetyIncrBy: 1,
		},
		{
			name: "skip when deviation not reached",
			state: DCAState{
				EntryPrice:        2500,
				ExecutedSafetyCnt: 0,
			},
			tick:       events.MarketTick{Symbol: "ETHUSDT", Price: 2490},
			wantResult: false,
		},
	}

	cfg := domain.DCAConfig{
		Symbol:            "ETHUSDT",
		BaseOrderQuote:    50,
		SafetyOrderQuote:  25,
		MaxSafetyOrders:   3,
		PriceDeviationPct: 1,
		VolumeScale:       1.2,
		StepScale:         1,
		TakeProfitPct:     1,
	}

	for _, tt := range tests {
		tt := tt
		t.Run(tt.name, func(t *testing.T) {
			decision, nextState, ok := EvaluateDCA(cfg, tt.state, tt.tick)
			if ok != tt.wantResult {
				t.Fatalf("got decision=%v, want=%v", ok, tt.wantResult)
			}
			if !ok {
				return
			}
			if tt.wantReason != "" && decision.Reason != tt.wantReason {
				t.Fatalf("got reason=%s, want=%s", decision.Reason, tt.wantReason)
			}
			if nextState.ExecutedSafetyCnt != tt.state.ExecutedSafetyCnt+tt.wantSafetyIncrBy {
				t.Fatalf(
					"got safety count=%d, want=%d",
					nextState.ExecutedSafetyCnt,
					tt.state.ExecutedSafetyCnt+tt.wantSafetyIncrBy,
				)
			}
		})
	}
}
