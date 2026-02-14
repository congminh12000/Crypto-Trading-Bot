# SLO and Operational Targets

## SLO (Phase 1)

- Availability: **99.9%** monthly
- Tick -> decision latency p95: **< 250ms**
- API read latency p95: **< 300ms**
- Realtime fanout latency p95: **< 500ms**

## Error Budget

- Monthly downtime budget (99.9%): ~43m 49s

## Alerting Policy

- P1: ACK in < 5 minutes, mitigation started immediately
- P2: ACK in < 15 minutes
- P3: triage in business hours

## Recovery Targets

- RTO: < 30 minutes
- RPO: < 5 minutes

## Readiness Gates for Cohort Rollout

- 7 consecutive days with no unresolved P1 before expanding cohort
- Load test pass at target concurrency and bot count
- On-call rota coverage confirmed
