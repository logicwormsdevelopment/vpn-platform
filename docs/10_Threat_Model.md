# Threat Model

## Status

Proposed foundation document. This must be reviewed before production implementation and updated whenever major architecture changes.

## Goal

Protect users, platform integrity, subscription revenue, and infrastructure while preserving the trust-first VPN promise.

## Assets

- User trust and privacy expectations.
- VPN server private keys and server access.
- User/device identifiers.
- Subscription entitlement state.
- Issued VPN peer configs.
- Backend API credentials and signing keys.
- Admin accounts and operational tooling.
- App signing keys and store credentials.
- Monitoring and operational logs.

## Trust boundaries

- Mobile app to backend API.
- Flutter layer to native Android/iOS VPN modules.
- Backend API to subscription providers.
- Backend API to VPN server inventory/provisioning systems.
- Admin tooling to production systems.
- VPN node to internet traffic path.
- Observability tooling to operational data.

## Threats and required mitigations

### Critical

- Reverse engineering exposes reusable VPN configs.
  - Issue short-lived or revocable configs.
  - Never ship private server keys or admin credentials in the app.
  - Treat client-side secrets as extractable.

- Compromised backend grants unauthorized VPN access.
  - Use least-privilege service credentials.
  - Require server-side subscription validation.
  - Add audit logs for entitlement and config issuance changes.

- Compromised VPN node exposes sensitive operational data.
  - Do not log browsing history, DNS queries, packet contents, destination URLs, or traffic payloads.
  - Harden nodes and limit access.
  - Support node rotation and rapid removal from inventory.

- Tunnel failure leaks traffic outside the VPN.
  - Define platform-specific leak prevention behavior before MVP.
  - Test DNS, IPv6, reconnect, sleep/wake, network changes, and app termination.

- Admin account compromise changes servers, plans, or configs.
  - Require MFA for production admin access.
  - Use role-based access control.
  - Record audit events for production changes.

### Important

- Free-tier abuse overloads servers.
  - Rate-limit config issuance and session creation.
  - Track aggregate bandwidth where required for limits.
  - Separate free and premium pools.

- Subscription fraud grants premium access.
  - Verify receipts server-side.
  - Bind entitlements to account/device rules.
  - Recheck entitlements periodically and on reconnect.

- API abuse enumerates servers or issues excess configs.
  - Use per-device, per-account, and per-IP rate limits.
  - Avoid exposing unnecessary internal server metadata.
  - Add anomaly detection for config issuance patterns.

- Analytics or crash tooling collects sensitive data by accident.
  - Review SDKs before adoption.
  - Redact identifiers and network data.
  - Disable payload capture and request body logging.

### Nice to Have

- Security review checklist for each milestone.
- Automated dependency and secret scanning.
- External penetration test before public launch.

## Abuse cases

- A modified app bypasses premium checks.
- A user shares issued configs across many devices.
- A bot farm consumes free bandwidth.
- An attacker floods config issuance endpoints.
- A malicious operator attempts to inspect user activity.
- A compromised admin account drains premium servers into the free pool.

## Open questions

- What formal threat modeling method should be used for release reviews?
- Should the platform support device attestation, and on which milestone?
- What is the acceptable balance between abuse prevention and anonymous/free use?
- What external security review is required before launch?
