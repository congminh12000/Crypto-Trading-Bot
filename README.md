# Crypto Trading Bot SaaS Monorepo

Production-oriented MVP foundation for a Binance Spot paper-trading SaaS.

## Scope Implemented in This Repository

- Monorepo with pnpm workspace and Turborepo config
- `apps/web`: Next.js App Router frontend with Auth.js, Server Actions, TanStack Query/Table, RHF+Zod, Tailwind/shadcn/Radix, lightweight-charts + Recharts
- `apps/api`: Fastify TypeScript API with auth/bot/admin routes
- `packages/shared`: public contracts and event schemas
- `services/bot-engine`: Go strategy engine skeleton (Grid + DCA)
- `services/market-data`: Go Binance market stream skeleton
- `apps/api/prisma`: PostgreSQL schema for core data model
- `infra/aws/terraform`: AWS deployment baseline (ECS on EC2)
- `observability`: Prometheus + alert rules + Grafana starter

## Architecture

- Web UI uses REST + WebSocket for realtime bot/order/pnl/alerts updates.
- API layer owns auth, bot orchestration, query models, and admin operations.
- Market data service ingests Binance stream, normalizes ticks, publishes NATS events.
- Bot engine consumes market events and emits simulated orders/fills.
- Postgres stores durable state; Redis stores hot projections/locks.

## Quick Start

1. Install dependencies:

```bash
pnpm install
```

2. Start infra dependencies:

```bash
docker compose up -d
```

3. Generate Prisma client:

```bash
pnpm db:generate
```

4. Start all apps:

```bash
pnpm dev
```

5. (Optional) run Go services:

```bash
cd services/market-data && go run ./cmd/market-data
cd services/bot-engine && go run ./cmd/bot-engine
```

## Command Notes

- Root scripts use `pnpm -r` for maximum compatibility across local environments.
- Turborepo tasks are still available via:

```bash
pnpm turbo:build
pnpm turbo:typecheck
pnpm turbo:test
```

## Workspace Layout

```text
apps/
  api/
  web/
packages/
  shared/
services/
  bot-engine/
  market-data/
infra/
  aws/terraform/
observability/
docs/
```

## SLO Target (Phase 1)

- Availability: 99.9%
- Tick -> decision p95: < 250ms
- API read p95: < 300ms
- Web fanout p95: < 500ms

## Notes

This baseline is intentionally paper-trading only. Real order execution and exchange key custody are explicitly out of scope for this phase.
