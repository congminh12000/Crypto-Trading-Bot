package events

import (
	"encoding/json"
	"fmt"
)

// MarketTickEvent is the internal normalized market tick event schema.
type MarketTickEvent struct {
	EventID   string `json:"eventId"`
	EventType string `json:"eventType"`
	Symbol    string `json:"symbol"`
	TS        int64  `json:"ts"`
	Price     string `json:"price"`
	Source    string `json:"source"`
}

// Publisher sends normalized market tick events to downstream systems.
type Publisher interface {
	PublishTick(event MarketTickEvent) error
}

// StdoutPublisher writes events to standard output.
type StdoutPublisher struct{}

// NewStdoutPublisher creates a publisher for local development.
func NewStdoutPublisher() *StdoutPublisher {
	return &StdoutPublisher{}
}

// PublishTick serializes and writes an event payload.
func (s *StdoutPublisher) PublishTick(event MarketTickEvent) error {
	b, err := json.Marshal(event)
	if err != nil {
		return err
	}
	fmt.Println(string(b))
	return nil
}
