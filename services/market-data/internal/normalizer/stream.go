package normalizer

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"strconv"
	"time"

	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/binance"
	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/events"
	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/store"
)

// Stream pulls market prices, normalizes them, and publishes events.
type Stream struct {
	client    *binance.Client
	publisher events.Publisher
	cache     *store.PriceCache
}

// NewStream builds a stream normalizer pipeline.
func NewStream(client *binance.Client, publisher events.Publisher, cache *store.PriceCache) *Stream {
	return &Stream{
		client:    client,
		publisher: publisher,
		cache:     cache,
	}
}

// PullAndPublish fetches a ticker for one symbol and publishes a normalized market.tick event.
func (s *Stream) PullAndPublish(ctx context.Context, symbol string) error {
	ticker, err := s.client.GetPrice(ctx, symbol)
	if err != nil {
		return fmt.Errorf("get price: %w", err)
	}

	if _, err := strconv.ParseFloat(ticker.Price, 64); err != nil {
		return fmt.Errorf("invalid price %q: %w", ticker.Price, err)
	}

	s.cache.Set(symbol, ticker.Price)

	eventID, err := randomID()
	if err != nil {
		return fmt.Errorf("event id: %w", err)
	}

	return s.publisher.PublishTick(events.MarketTickEvent{
		EventID:   eventID,
		EventType: "market.tick",
		Symbol:    ticker.Symbol,
		TS:        time.Now().UnixMilli(),
		Price:     ticker.Price,
		Source:    "binance-spot",
	})
}

func randomID() (string, error) {
	buf := make([]byte, 8)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return hex.EncodeToString(buf), nil
}
