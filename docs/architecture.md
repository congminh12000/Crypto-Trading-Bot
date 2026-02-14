# System Architecture (MVP)

## Services

- **Web (`apps/web`)**: React + Vite dashboard with realtime stream
- **API (`apps/api`)**: Fastify BFF/API layer with auth, bot/admin endpoints
- **Market Data (`services/market-data`)**: Binance ingest + normalized market tick events
- **Bot Engine (`services/bot-engine`)**: strategy evaluation and paper order simulation

## Runtime Flow

1. Market data service ingests ticker updates from Binance.
2. Market updates are normalized to `market.tick` and published to event bus (stdout placeholder now, NATS in phase 2).
3. Bot engine consumes ticks, evaluates Grid/DCA strategies, emits simulated orders.
4. API serves read models and pushes realtime events via WebSocket.
5. Web dashboard renders bot/order/pnl/alert states.

## Data Plane

- PostgreSQL for source-of-truth state
- Redis for hot cache and distributed locks
- NATS JetStream for event transport
- S3 for exports/reports

## Reliability Controls

- Symbol-partition worker model in bot-engine
- Backpressure drop-oldest strategy in tick queue
- Service-level health endpoints and telemetry hooks
- Incident response runbooks in `docs/runbooks`
