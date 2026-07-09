# Technology Stack

## Current recommendation

This stack is a draft and must be validated through research before production implementation.

## Mobile

- Flutter for shared UI and product logic.
- Kotlin for Android VPN module and Android-specific lifecycle.
- Swift for iOS Network Extension / Packet Tunnel integration.

## VPN protocol

Initial target: WireGuard.

Final selection requires an Engineering Decision Record comparing:

- WireGuard
- OpenVPN
- IKEv2/IPsec
- Any required fallback protocols

## Backend

Candidate options:

- NestJS / Node.js
- Laravel
- Go

Selection criteria:

- Maintainability
- Developer speed
- Subscription integration
- Server orchestration needs
- Observability
- Security
- Long-term hiring availability

## Database

Candidate options:

- PostgreSQL as primary relational database.
- Redis for rate limits, sessions, queues, and short-lived state.

## Admin panel

Candidate options:

- Next.js admin dashboard.
- Internal-only MVP panel first.

## Infrastructure

Expected needs:

- VPS/cloud VPN nodes.
- Free and premium server pools.
- Health checks.
- Load metrics.
- Deployment automation.
- Secret management.
- Monitoring and alerting.

## Development tooling

- GitHub repository.
- Feature branches.
- GitHub Actions later.
- Flutter analysis and tests.
- Backend tests.
- Static checks.
- Dependency/security scanning.
