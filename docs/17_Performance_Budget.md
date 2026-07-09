# Performance Budget

## Status

Proposed foundation document. Budgets should be validated during proof-of-concepts and adjusted with evidence.

## Goal

Keep the app fast, connection flow simple, and server experience reliable without overbuilding too early.

## User-facing budgets

### Critical

- App home screen should appear quickly enough that connect is the first obvious action.
- Connect flow must avoid unnecessary login, onboarding, or paywall steps for free users.
- The app must not show "connected" until the native layer confirms tunnel establishment.
- Premium users should have consistently better server quality than free users.

### Important

- Cold start target: under 2 seconds on common supported devices.
- Server list refresh target: under 2 seconds on healthy networks.
- Connect attempt target: under 5 seconds when server and network are healthy.
- Reconnect after network transition target: under 10 seconds where platform APIs allow.
- Backend config issuance target: under 500 ms at normal load.

### Nice to Have

- Show progressive state feedback if connect takes longer than expected.
- Cache safe non-sensitive server metadata for faster startup.
- Preselect best eligible server before the user taps Connect when possible.

## Backend budgets

- Config issuance endpoints must be rate-limited and observable.
- Server inventory reads should tolerate bursts from app launches.
- Subscription verification should use provider-safe caching where allowed.
- API errors should be explicit and machine-readable.

## Server budgets

- Free servers may be more constrained but must not feel broken.
- Premium servers should avoid sustained overload.
- Health and load metrics must drive server selection.
- Unhealthy servers must be removed from selection quickly.

## Measurement requirements

- Track app startup, server list load, connect success/failure, connect duration, and reconnect duration.
- Track backend latency, error rate, and config issuance rate.
- Track server load, active peers, bandwidth, packet drops, and tunnel failures.
- Do not include browsing history, DNS queries, destination URLs, or traffic content in performance metrics.

## Open questions

- What minimum device and OS versions will be supported?
- What connection duration is acceptable for each launch region?
- What throughput target defines premium quality?
- What metrics tooling will be used?
