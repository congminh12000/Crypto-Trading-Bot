# Runbook: P1 Incident Response

## Trigger

- Critical production failure impacting trading simulation, bot execution, or realtime visibility.

## First 5 Minutes

1. Acknowledge alert in PagerDuty/incident channel.
2. Assign Incident Commander (IC).
3. Capture blast radius (users, bots, symbols affected).
4. Freeze risky operations (optional: admin pause-all bots).

## Stabilization

1. Check API health, DB, Redis, event bus, and market feed.
2. Roll back most recent deployment if incident correlates with release.
3. Switch to degraded mode (read-only dashboard if required).

## Communication

1. Update incident channel every 10 minutes.
2. Notify affected users via in-app banner + email if severity persists > 15 minutes.

## Resolution and Follow-up

1. Validate system stability for at least 30 minutes.
2. Close incident and open postmortem ticket.
3. Complete postmortem within 24 hours.
