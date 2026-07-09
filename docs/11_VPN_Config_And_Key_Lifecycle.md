# VPN Config and Key Lifecycle

## Status

Proposed foundation document. Final protocol-specific details require an EDR after VPN protocol research.

## Goal

Ensure VPN access is dynamic, revocable, auditable, and safe if the mobile app is reverse engineered.

## Principles

- The mobile app must not contain VPN server private keys.
- The mobile app must not contain reusable production peer configs.
- VPN configuration material is sensitive.
- Config issuance must be authorized by backend policy.
- Configs should be short-lived or revocable where practical.
- Flutter should not own protocol-specific config internals.

## Proposed lifecycle

1. App requests server list and eligibility from backend.
2. Backend validates device/account status, free-tier policy, and premium entitlement.
3. Backend selects or confirms an eligible server.
4. Backend issues a VPN config or config reference.
5. Native VPN layer starts the tunnel using the issued material.
6. App reports privacy-safe connection success/failure events.
7. Backend expires, rotates, or revokes config according to policy.

## Critical requirements

- Config issuance must require backend authorization.
- Premium server config issuance must require server-side entitlement validation.
- Issued configs must be tied to a device/account/session policy.
- Server private keys must never leave controlled infrastructure.
- Revocation must be possible for abuse, subscription expiry, compromised devices, and server retirement.
- Config material must not be logged in plaintext by app, backend, CI, analytics, crash reporting, or support tooling.

## Important requirements

- Prefer per-device or per-session peer material over shared configs.
- Store active config material only as long as needed.
- Use secure platform storage if temporary persistence is required.
- Define config expiry separately for free and premium tiers.
- Revalidate entitlement before issuing fresh premium configs.
- Rate-limit config issuance to reduce abuse and backend load.
- Provide clear native error codes for expired, revoked, invalid, and server-unavailable configs.

## Nice-to-Have requirements

- Automated peer cleanup on VPN nodes.
- Emergency mass revocation process.
- Config issuance audit dashboard.
- Device self-service revocation for users.

## Proposed data classification

- Server private key: Critical secret.
- Peer private key: Sensitive secret.
- Peer public key: Internal operational data.
- Server endpoint: Public or semi-public operational data.
- Subscription entitlement: Sensitive account data.
- Config issuance event: Privacy-sensitive operational event.

## Open questions

- Should peer private keys be generated on-device, backend-side, or by a controlled key service?
- What is the target config lifetime for free and premium users?
- How many active devices should a premium subscription allow?
- How will revocation be enforced on each VPN server?
- What config format should Flutter see, if any, versus native-only handling?
