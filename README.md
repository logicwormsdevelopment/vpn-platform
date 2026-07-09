# vpn-platform

Trust-first VPN platform for Android and iOS.

This repository is currently in documentation and architecture foundation work. It is not ready for application, backend, or infrastructure implementation until the required research and Engineering Decision Records are completed.

## Direction

- Product: simple VPN app with one clear path to connect.
- App: Flutter for shared UI and product logic.
- Android VPN layer: Kotlin native module using Android VPN APIs.
- iOS VPN layer: Swift Network Extension / Packet Tunnel extension.
- VPN protocol: WireGuard is the initial target, pending final EDR.
- Backend: to be decided after research.
- Repository: monorepo initially.

## Working rules

- Documentation and architecture decisions come before major implementation.
- Do not commit secrets, server private keys, signing keys, provisioning profiles, API keys, or production credentials.
- Do not hardcode VPN server credentials or peer configs in the app.
- Do not collect browsing history, DNS query history, traffic payloads, destination URLs, or packet contents.
- Premium users must never see ads.
- Free users must not be blocked by disturbing ads before connecting.

## Documentation

The documentation source of truth starts at `docs/00_Project_Index.md`.

Key foundation areas include:

- Product vision and architecture direction.
- Technology stack candidates.
- Risk assessment.
- Privacy and no-logs policy.
- Threat model.
- VPN config and key lifecycle.
- Identity and subscription model.
- Leak prevention.
- Infrastructure security.
- Trust engineering.
- Performance and server quality standards.

## Current milestone

Milestone 0.1 strengthens the documentation foundation before implementation. The next milestone should produce researched EDRs for the major open decisions.

## Before implementation

Complete or approve the relevant EDRs for:

- Flutter plus native VPN module architecture.
- VPN protocol selection and fallback posture.
- Backend stack and database.
- Server architecture and provisioning.
- Identity, subscription, and receipt verification.
- Observability and operational logging.
