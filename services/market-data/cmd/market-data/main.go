package main

import (
	"context"
	"log"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/binance"
	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/events"
	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/normalizer"
	"github.com/minhphan/crypto-trading-bot/services/market-data/internal/store"
)

func main() {
	ctx, cancel := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer cancel()

	baseURL := os.Getenv("BINANCE_REST_URL")
	if baseURL == "" {
		baseURL = "https://api.binance.com"
	}

	rawSymbols := os.Getenv("MARKET_SYMBOLS")
	if rawSymbols == "" {
		rawSymbols = "BTCUSDT,ETHUSDT,SOLUSDT"
	}

	symbols := make([]string, 0)
	for _, symbol := range strings.Split(rawSymbols, ",") {
		symbol = strings.TrimSpace(strings.ToUpper(symbol))
		if symbol != "" {
			symbols = append(symbols, symbol)
		}
	}

	publisher := events.NewStdoutPublisher()
	cache := store.NewPriceCache()
	client := binance.NewClient(baseURL)
	stream := normalizer.NewStream(client, publisher, cache)

	log.Printf("market-data starting symbols=%v", symbols)

	ticker := time.NewTicker(750 * time.Millisecond)
	defer ticker.Stop()

	for {
		select {
		case <-ctx.Done():
			log.Println("market-data shutting down")
			return
		case <-ticker.C:
			for _, symbol := range symbols {
				if err := stream.PullAndPublish(ctx, symbol); err != nil {
					log.Printf("pull failed symbol=%s err=%v", symbol, err)
				}
			}
		}
	}
}
