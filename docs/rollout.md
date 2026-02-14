# Rollout Plan

## Cohorts

1. Cohort A: 100 users
2. Cohort B: 300 users
3. Cohort C: 1,000 users

## Gate Criteria

- No P1 incidents in last 7 days
- p95 latencies below target
- Data consistency checks pass
- Incident runbooks validated in game-day simulation

## Operational Steps

1. Deploy to staging and run soak test 72h.
2. Open feature flag for selected cohort.
3. Monitor SLO dashboard and alert channels.
4. Conduct post-rollout review after 24h and 7 days.
