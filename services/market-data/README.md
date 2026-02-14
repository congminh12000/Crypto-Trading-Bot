# Market Data Service (Go)

Binance Spot market data normalization service.

## Highlights

- Binance REST polling fallback for MVP
- Normalized `market.tick` event schema
- Concurrent-safe local price cache
- Publisher abstraction for NATS integration

## Run

```bash
cd services/market-data
go run ./cmd/market-data
```

## Environment

- `BINANCE_REST_URL` (default: `https://api.binance.com`)
- `MARKET_SYMBOLS` (default: `BTCUSDT,ETHUSDT,SOLUSDT`)
