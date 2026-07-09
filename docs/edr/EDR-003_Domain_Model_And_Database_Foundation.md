# EDR-003: Domain Model and Database Foundation

## Status

Accepted

## Date

2026-07-09

## Context

Milestone 1.3 establishes the first production database architecture for the VPN
control plane. The database must support anonymous-first usage, future account
upgrade, mobile and desktop clients, free and premium server pools,
backend-issued WireGuard configurations, privacy-safe operational observability,
and server-side subscription enforcement.

The model must not store browsing history, DNS query history, traffic contents,
destination hosts, destination IPs, packet payloads, or per-user traffic volume.

## Options considered

### Minimal billing-only model

Pros:

- Fast to implement.
- Enough for basic subscription checks.

Cons:

- Does not model device-specific config issuance.
- Weak foundation for revocation, audit, server pools, and VPN node operations.
- Would likely require disruptive migrations before production launch.

### Full domain foundation model

Pros:

- Models identity, devices, subscriptions, entitlements, regions, pools,
  servers, peers, leases, sessions, health, and audit events up front.
- Supports free and premium pools without embedding policy in the app.
- Supports backend-issued, revocable VPN configuration material.
- Leaves room for desktop clients and future providers.

Cons:

- More tables and relationships before business logic exists.
- Requires disciplined retention policies to keep operational data privacy-safe.

## Decision

Use a Prisma/PostgreSQL schema with UUID primary keys, explicit enums,
foreign-key relationships, timestamp columns, soft deletes where records
represent mutable domain state, and privacy-safe operational records for health,
configuration leases, connection sessions, and audit events.

## ER diagram

```text
Identity
  | 1..n
  +---- Device
  |
  +---- Subscription 1..n ---- Entitlement
  |                                |
  |                                | 0..n
  |                                v
  +---- ConfigurationLease ---- WireGuardPeer ---- Server ---- ServerPool ---- Region
  |             |                    |                |
  |             |                    |                +---- ServerHealth
  |             |                    |
  |             +---- ConnectionSession
  |
  +---- AuditEvent

Device
  +---- WireGuardPeer
  +---- ConfigurationLease
  +---- ConnectionSession
  +---- AuditEvent

Region
  +---- ServerPool
  +---- Server
```

## Entity summary

- `Identity`: Anonymous-first principal. It can later be upgraded or linked to
  an account using hashed provider identifiers.
- `Device`: A registered client installation for mobile, desktop, web, or
  service clients. It stores privacy-safe client metadata and status.
- `Subscription`: Server-side record of a store or manual billing source.
- `Entitlement`: Effective access state derived from free policy or a
  subscription, such as free or premium access.
- `Region`: Public routing geography used to group pools and servers.
- `ServerPool`: A region-scoped free or premium pool used by backend routing.
- `Server`: A VPN node with operational status and WireGuard public endpoint
  metadata.
- `ServerHealth`: Point-in-time health/capacity samples for node selection.
- `WireGuardPeer`: A server-side peer assignment with public key, assigned
  address, expiry, and revocation state. It does not store server private keys.
- `ConfigurationLease`: A backend-issued configuration grant tied to a peer,
  server, device, identity, and optional entitlement.
- `ConnectionSession`: Privacy-safe lifecycle event for connection attempts and
  outcomes. It intentionally excludes traffic contents, destinations, DNS
  queries, browsing history, and traffic volume.
- `AuditEvent`: Privacy-safe audit trail for security and operational changes.

## Relationships

- An `Identity` may have many `Device` records. A device may remain nullable to
  preserve records after unlinking or deletion.
- An `Identity` may have many `Subscription` records for restore, provider
  changes, or multiple billing sources.
- A `Subscription` may create many `Entitlement` records over time.
- An `Identity` may have many `Entitlement` records so free, premium, expired,
  or revoked states can be represented independently.
- A `Region` has many `ServerPool` records and many `Server` records.
- A `ServerPool` belongs to one `Region` and has many `Server` records.
- A `Server` belongs to one `Region` and one `ServerPool`.
- A `Server` has many `ServerHealth` samples.
- A `Server` has many `WireGuardPeer` records.
- A `WireGuardPeer` may be tied to an `Identity` and `Device`, and always
  belongs to a `Server`.
- A `ConfigurationLease` ties backend authorization to a `WireGuardPeer`,
  `Server`, optional `Identity`, optional `Device`, and optional `Entitlement`.
- A `ConnectionSession` references the selected `Server` and may reference the
  `Identity`, `Device`, and `ConfigurationLease` involved in the attempt.
- An `AuditEvent` may reference the acting `Identity` and `Device`.

## Indexing decisions

- Foreign-key columns are indexed for joins and policy lookups.
- Status fields are indexed for active/revoked/expired filtering.
- Expiry and period-end fields are indexed for cleanup and entitlement refresh.
- `Region.code`, `Server.hostname`, `WireGuardPeer.publicKey`, and
  `ConfigurationLease.configFingerprint` are unique for stable lookup.
- `ServerPool` is unique by region, tier, and name so free and premium pools can
  coexist predictably.
- `WireGuardPeer` is unique by server and assigned address to prevent address
  reuse on a node.
- `AuditEvent` is indexed by event type, severity, target, and creation time for
  privacy-safe investigations.

## Migration strategy

- No migration has been created or applied for this foundation schema yet.
- The first migration must be created only after schema review approval.
- The first migration name should be `init_domain_foundation`.
- Migration review must confirm that no secrets, VPN private keys, browsing
  history, DNS query history, traffic contents, destination data, or traffic
  volume fields are introduced.

## Privacy constraints

- Do not store browsing history.
- Do not store DNS query history.
- Do not store traffic contents.
- Do not store destination hosts or destination IPs.
- Do not store per-user traffic volume.
- Keep configuration material short-lived or revocable.
- Store provider identifiers as hashes where practical.

## Scalability considerations

- `ServerHealth`, `ConnectionSession`, and `AuditEvent` are likely to become
  high-volume tables. They should receive retention policies, partitioning, or
  archival before production traffic grows.
- `ServerHealth` retention should keep recent samples for routing decisions and
  aggregate or delete older samples after the operational window expires.
- `ConnectionSession` retention should preserve only privacy-safe lifecycle
  state needed for reliability, fraud controls, and support diagnostics.
- `AuditEvent` retention should be longer than session and health data, but
  partitioning or archival should be planned before high-volume admin and
  automated control-plane events are introduced.
- `ConfigurationLease` and `WireGuardPeer` cleanup should be automated to avoid
  stale peer state on VPN nodes.
- Region and pool routing can evolve without changing mobile clients because the
  backend owns server selection and config issuance.
- Desktop clients are represented through `DevicePlatform` and `ClientKind`
  enums without requiring a separate identity model.
- Subscription and entitlement are separate so provider-specific billing details
  do not leak into access checks.
- Audit metadata must remain schema-light but privacy-reviewed before broad use.

## Risks

- Optional identity/device references make privacy-preserving deletion easier
  but require careful authorization checks in service code.
- High-volume operational tables can grow quickly without retention work.
- Hashing provider identifiers requires consistent normalization and key
  management that has not yet been implemented.
- Prisma schema constraints cannot enforce every cross-table invariant, such as
  a server always matching its pool region.

## Mitigations

- Add service-layer authorization checks before issuing configuration leases.
- Define retention and partitioning before production launch.
- Define provider identifier hashing and normalization in a future security EDR.
- Add integration tests when business logic is introduced.

## Consequences

The backend now has a production-oriented data foundation for identity,
entitlement enforcement, server routing, WireGuard peer issuance, operational
health, privacy-safe session lifecycle tracking, and auditability. Business
logic remains intentionally unimplemented.

## Review date

Before Milestone 2 backend service implementation and again before production
traffic.
