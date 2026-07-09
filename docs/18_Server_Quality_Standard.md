# Server Quality Standard

## Status

Proposed foundation document. Final thresholds require real-world testing and provider research.

## Goal

Define what makes a VPN server eligible for user traffic, premium traffic, free traffic, or retirement.

## Server states

- Candidate: provisioned but not serving users.
- Healthy: eligible for normal selection.
- Degraded: serving limited or no new sessions.
- Draining: no new sessions; existing sessions may finish.
- Disabled: removed from selection.
- Retired: decommissioned and removed from inventory.

## Critical requirements

- Server inventory must be backend-controlled.
- The app must not hardcode production server lists as the source of truth.
- Unhealthy servers must be removed from auto-selection.
- Free and premium pools must be separable.
- Server health must include more than "host is reachable."
- Node retirement must revoke or expire related configs.

## Important quality signals

- Region and provider.
- CPU and memory pressure.
- Bandwidth usage and provider limits.
- Active peer count.
- Connect success rate.
- Recent disconnect or failure rate.
- Packet loss or tunnel error indicators.
- Backend reachability.
- Config issuance and peer sync health.

## Proposed pool policy

### Free pool

- Can have speed, duration, region, or capacity limits.
- Must still meet minimum reliability standards.
- Should be protected from abuse with rate limits and load-aware selection.

### Premium pool

- Must have stricter load and reliability thresholds.
- Must never be accessible based only on client-side state.
- Should receive priority capacity planning.

## Maintenance rules

- Drain before planned maintenance where practical.
- Disable immediately on severe security or privacy risk.
- Retire nodes that repeatedly fail quality thresholds.
- Keep provider, region, version, and status metadata current.

## Open questions

- What exact health thresholds should define healthy, degraded, and disabled?
- Which regions are required for MVP?
- How many providers should be used at launch?
- What minimum premium throughput and latency should be promised, if any?
- How will server costs be allocated between free and premium pools?
