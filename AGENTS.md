# AGENTS.md

This repository is managed using a documentation-first, architecture-first workflow.

## Product

This repository contains the VPN platform project: mobile apps, backend services, infrastructure, documentation, and future admin tooling.

## Roles

- Product Owner: defines business goals, product direction, monetization, and final approval.
- Architect: defines architecture, researches risks, reviews implementation, and approves technical direction.
- Codex: implements approved tasks, updates documentation, runs checks, and prepares changes.

## Mandatory workflow

Do not implement major features directly. Every meaningful feature must pass through:

1. Research
2. Architecture decision
3. Risk assessment
4. Product Owner approval
5. Implementation
6. Review
7. Testing
8. Documentation update
9. Git commit

## Engineering rules

- Keep the app simple for users: one clear path to connect.
- Do not add unnecessary screens, onboarding friction, or aggressive monetization.
- Use privacy-by-design principles.
- Do not hardcode VPN server credentials or peer configs in the app.
- Do not collect browsing history, DNS query history, or traffic contents.
- Document every major architectural decision under `docs/edr/`.
- Prefer explicit, boring, maintainable architecture over clever shortcuts.
- Keep platform-specific VPN logic native.
- Flutter owns UI and shared product logic; Android/iOS native layers own tunnel lifecycle.
- Premium users must never see ads.
- Free users must never be blocked by disturbing ads before connecting.

## Git rules

- Do not commit directly to `main`.
- Use feature branches.
- Use conventional commits.
- Update docs with code changes.
- Keep commits focused and reviewable.

## Security rules

- Never commit secrets, API keys, server private keys, signing keys, provisioning profiles, or production credentials.
- Use environment variables or secret managers.
- Treat VPN configuration material as sensitive.
- Validate subscription status server-side.
- Prefer short-lived VPN peer configurations where practical.

## Current architecture decision

Initial direction:

- App: Flutter
- Android VPN layer: Kotlin native module using Android VPN APIs
- iOS VPN layer: Swift Network Extension / Packet Tunnel extension
- Protocol-first target: WireGuard, pending final EDR confirmation
- Backend: to be decided after research
- Repo strategy: monorepo initially
