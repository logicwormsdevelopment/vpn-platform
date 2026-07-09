# Identity and Subscription Model

## Status

Proposed foundation document. Final design requires EDR approval after store billing and backend research.

## Goal

Support simple free use, premium subscription access, restore purchase, abuse prevention, and multi-device behavior without unnecessary login friction.

## Product direction

- Free users should be able to connect with minimal friction.
- Login should be requested only when needed for premium, restore purchase, support, or multi-device use.
- Premium access must be verified server-side.
- The app must not be the source of truth for entitlement.

## Proposed identity layers

### Device identity

Used for anonymous/free usage limits, config issuance, abuse prevention, and support diagnostics.

Requirements:

- Generate or register a device identifier through backend policy.
- Do not use sensitive hardware identifiers when avoidable.
- Support reset/recovery behavior without creating easy abuse loops.
- Treat device identifiers as sensitive operational data.

### Account identity

Used for premium, restore purchase, support, and multi-device features.

Requirements:

- Avoid forcing account creation before basic free connection unless abuse controls require it.
- Support account recovery and subscription restore.
- Keep authentication simple and secure.

### Subscription entitlement

Used for premium server access and premium features.

Requirements:

- Verify Google Play Billing and Apple IAP server-side.
- Store entitlement state on backend.
- Recheck entitlement on config issuance and periodically.
- Premium users must never see ads.
- Expired subscriptions must fail safely and clearly.

## Critical requirements

- Never trust client-only premium state.
- Do not issue premium configs without backend entitlement validation.
- Prevent one subscription from being shared across unlimited devices unless explicitly allowed.
- Define restore purchase behavior before store submission.
- Keep billing provider secrets out of mobile apps.

## Important requirements

- Provide clear states: free, premium active, premium expired, premium grace period, unknown/offline.
- Design for Apple and Google receipt differences.
- Define how entitlement changes propagate to active sessions.
- Rate-limit account creation, login, restore, and config issuance.
- Record privacy-safe audit events for entitlement changes.

## Nice-to-Have requirements

- Family or team plan support later.
- User-visible device management later.
- Referral model later, after abuse review.

## Open questions

- Is account creation required for subscriptions, or can store-linked anonymous premium work initially?
- How many devices are allowed per subscription?
- Is there a grace period for temporary billing verification failure?
- How often should active premium sessions revalidate entitlement?
- What authentication method best supports trust and simplicity?
