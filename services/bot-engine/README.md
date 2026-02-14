# Bot Engine Service (Go)

Paper-trading strategy engine for Grid and DCA bots.

## Highlights

- Symbol-partition worker pool
- Grid and DCA strategy evaluators
- Risk guardrails for per-order and per-day notional limits
- Table-driven strategy tests

## Run

```bash
cd services/bot-engine
go run ./cmd/bot-engine
```

## Test

```bash
go test ./...
go test -race ./...
```
