# Runbook: Binance Stream Disconnect

## Symptoms

- Market tick rate drops to zero.
- Stale symbol prices across bots.
- Tick-to-decision latency spikes due to retry loops.

## Immediate Actions

1. Verify upstream Binance status.
2. Ensure market-data service fallback REST poll is running.
3. Restart market-data task if reconnect loop is stuck.

## Validation

1. Confirm `market.tick` events resume for top symbols.
2. Check bot-engine order generation recovers within SLO.
3. Verify dashboard feed status turns healthy.

## Preventive Action

- Tune reconnect backoff and circuit breaker thresholds.
- Add canary symbol alert for feed freshness.
