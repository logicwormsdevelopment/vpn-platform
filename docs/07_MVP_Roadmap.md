# MVP Roadmap

## Milestone 0 — Foundation

Goal: create documentation, architecture rules, repository standards, and decision process.

Deliverables:

- Product vision
- Architecture foundation
- Risk assessment
- Privacy/trust strategy
- Store compliance checklist
- Git workflow
- Coding standards
- EDR structure

## Milestone 1 — Research and decisions

Goal: finalize critical architecture decisions before code.

Deliverables:

- EDR-001: Flutter + native VPN modules
- EDR-002: VPN protocol selection
- EDR-003: Backend stack
- EDR-004: Server architecture
- EDR-005: Subscription and identity model

## Milestone 2 — Android VPN proof-of-concept

Goal: prove Android can connect/disconnect reliably using one test server.

Deliverables:

- Minimal Android native VPN implementation
- Flutter bridge prototype
- Basic connection state model
- Test notes

## Milestone 3 — iOS VPN proof-of-concept

Goal: prove iOS can connect/disconnect reliably using one test server.

Deliverables:

- iOS Network Extension prototype
- Flutter bridge prototype
- Basic connection state model
- Test notes

## Milestone 4 — Backend foundation

Goal: dynamic config delivery and server inventory.

Deliverables:

- Device identity
- Server list
- Config issuance API
- Free/premium pool model
- Health status model

## Milestone 5 — App MVP

Goal: simple one-button VPN app.

Deliverables:

- Home/connect screen
- Auto server selection
- Manual server list
- Free/premium labels
- Settings
- Error states

## Milestone 6 — Subscriptions

Goal: premium monetization without compromising trust.

Deliverables:

- Google Play Billing
- Apple IAP
- Backend verification
- Restore purchase
- Premium server access

## Milestone 7 — Stability and launch readiness

Goal: production-quality beta.

Deliverables:

- Reconnect behavior
- Network change handling
- Monitoring
- Crash reporting
- Store compliance review
- Privacy policy and terms
- Beta release
