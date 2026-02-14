package domain

// BotKind identifies the strategy type assigned to a bot.
type BotKind string

// BotStatus describes the runtime state of a bot.
type BotStatus string

const (
	BotKindGrid BotKind = "GRID"
	BotKindDCA  BotKind = "DCA"
)

const (
	BotStatusRunning BotStatus = "RUNNING"
	BotStatusPaused  BotStatus = "PAUSED"
	BotStatusStopped BotStatus = "STOPPED"
	BotStatusError   BotStatus = "ERROR"
)

type Bot struct {
	ID     string
	UserID string
	Kind   BotKind
	Status BotStatus
	Config any
}

// GridConfig contains static parameters for a grid strategy bot.
type GridConfig struct {
	Symbol       string
	LowerPrice   float64
	UpperPrice   float64
	GridLevels   int
	QuotePerGrid float64
	TakeProfit   float64
	StopLoss     float64
}

// DCAConfig contains static parameters for a DCA strategy bot.
type DCAConfig struct {
	Symbol            string
	BaseOrderQuote    float64
	SafetyOrderQuote  float64
	MaxSafetyOrders   int
	PriceDeviationPct float64
	VolumeScale       float64
	StepScale         float64
	TakeProfitPct     float64
	StopLossPct       float64
}
