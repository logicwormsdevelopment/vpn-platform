# EDR-005: Anonymous Device Registration

## Status

Accepted

## Date

2026-07-10

## Context

Milestone 1.5 introduces the first identity workflow for the VPN control plane.
The product is anonymous-first: a user must be able to register a device before
login, subscription linking, or VPN configuration issuance.

Device identity is required before a future backend can issue revocable VPN
configuration material. The registration flow must avoid collecting email,
password, phone number, advertising identifiers, location, installed apps,
browsing history, DNS query history, traffic contents, or traffic destinations.

## Options considered

### Account-first registration

Pros:

- Easier future premium account linking.
- Familiar web-service identity model.

Cons:

- Adds login friction before first VPN connection.
- Conflicts with the anonymous-first product direction.
- Collects more personal data than the MVP needs.

### Anonymous device-first registration

Pros:

- Supports first connection without login.
- Creates a server-side identity and device boundary for later config issuance.
- Keeps the initial data set privacy-safe and minimal.

Cons:

- Account recovery and subscription linking must be added later.
- Anonymous installs need careful abuse controls before production traffic.

## Decision

Expose `POST /api/v1/devices/register` as the anonymous-first registration
endpoint. When a client provides an `installId`, derive a stable
`devicePublicId`, store only its hash in `Device.devicePublicIdHash`, and return
the same identity/device on repeated registration calls.

Create an anonymous `Identity`, an active `Device`, and a privacy-safe
`AuditEvent` for new device registrations. Do not issue VPN configuration
material, subscriptions, entitlements, account credentials, or session tokens in
this milestone.

## Reasoning

This gives the backend a durable device boundary for future config issuance
without forcing account creation. Hashing the public device identifier keeps the
database from storing the client-provided install identifier while still
supporting idempotent registration.

## Risks

- A client-generated `installId` can be lost when the app is reinstalled.
- Anonymous identifiers can be abused without rate limits.
- Desktop-specific platform detail is not represented in this API slice.

## Mitigations

- Treat registration as replaceable and account linking as a later recovery
  workflow.
- Add rate limiting and abuse controls before production traffic.
- Store `DESKTOP` requests as desktop client kind while preserving the existing
  database platform enum until a reviewed schema migration expands it.

## Consequences

The control plane now has an anonymous identity and device registration path
that future configuration issuance can depend on. Premium/account linking and
VPN config issuance remain intentionally out of scope.

## Review date

Before implementing VPN configuration issuance or account/subscription linking.
