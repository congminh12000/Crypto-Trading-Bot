package events

// MarketTick is a normalized market update consumed by the strategy engine.
type MarketTick struct {
	Symbol    string
	Price     float64
	Timestamp int64
}

// SimOrder is a paper-trading order emitted by a strategy decision.
type SimOrder struct {
	ID        string
	BotID     string
	Symbol    string
	Side      string
	Price     float64
	Qty       float64
	Reason    string
	Timestamp int64
}
