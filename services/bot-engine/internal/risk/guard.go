package risk

// Guard enforces notional limits for simulated orders.
type Guard struct {
	maxQuotePerOrder float64
	maxDailyNotional float64
	dailyUsed        float64
}

// NewGuard creates a new guard with per-order and per-day quote limits.
func NewGuard(maxQuotePerOrder, maxDailyNotional float64) *Guard {
	return &Guard{
		maxQuotePerOrder: maxQuotePerOrder,
		maxDailyNotional: maxDailyNotional,
	}
}

// Allow returns true if the order quote value is within configured limits.
func (g *Guard) Allow(quoteValue float64) bool {
	if quoteValue <= 0 {
		return false
	}
	if quoteValue > g.maxQuotePerOrder {
		return false
	}
	if g.dailyUsed+quoteValue > g.maxDailyNotional {
		return false
	}
	g.dailyUsed += quoteValue
	return true
}
