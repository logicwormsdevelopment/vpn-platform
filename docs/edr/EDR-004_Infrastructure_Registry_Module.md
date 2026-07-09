# EDR-004: Infrastructure Registry Module

## Status

Accepted

## Date

2026-07-09

## Context

Milestone 1.4 introduces the first control-plane API surface for managing VPN
infrastructure inventory. The module must manage regions, server pools, and
servers without implementing routing, entitlement, VPN configuration issuance,
or authentication logic.

## Options considered

### Direct Prisma access in controllers

Pros:

- Minimal code.
- Fast initial delivery.

Cons:

- Couples HTTP concerns to persistence details.
- Makes audit hooks and future authorization harder to add cleanly.
- Encourages business rules to spread across controllers.

### Service and repository boundaries

Pros:

- Keeps controllers focused on HTTP and DTO validation.
- Keeps Prisma query details inside repositories.
- Gives services a clear place for audit events, authorization, and topology
  invariants later.

Cons:

- More files for a small initial API surface.

## Decision

Implement Infrastructure Registry with NestJS controllers, DTOs, services, and
repositories. Controllers expose CRUD APIs under `/infrastructure/*`, services
own audit-ready boundaries and relationship checks, and repositories own Prisma
queries and soft-delete filtering.

## API scope

- `Region` CRUD.
- `ServerPool` CRUD.
- `Server` CRUD.
- Pagination and filtering on list endpoints.
- Soft delete through `deletedAt`.
- No authentication or authorization yet.
- No seed data yet.
- No migration SQL created or applied as part of this milestone.

## Boundaries

- Controllers handle routing, path parameters, query DTOs, request bodies, and
  Swagger annotations.
- Services handle not-found behavior, unique-write error mapping, relationship
  checks, and future audit event placement.
- Repositories handle Prisma calls, pagination, filtering, relation includes,
  and soft-delete writes.
- Prisma integration is provided through a shared `PrismaService`.

## Relationships enforced

- A server pool must reference an existing, non-deleted region.
- A server must reference an existing, non-deleted region.
- A server must reference an existing, non-deleted server pool.
- A server's pool must belong to the same region as the server.

## Risks

- Authentication is intentionally absent, so these endpoints must not be exposed
  beyond trusted development or internal environments yet.
- Soft-deleted parent records are not cascaded to children in this milestone.
- Referential conflicts from existing child records may still need dedicated
  product behavior before hard archival or purge operations.

## Mitigations

- Keep endpoints behind environment controls until authentication exists.
- Add authorization and audit event emission at the service boundary.
- Add integration tests once migrations and a test database strategy are
  approved.

## Consequences

The control plane now has a maintainable API foundation for infrastructure
inventory without introducing routing decisions, VPN business logic, config
issuance, authentication, migrations, or seed data.

## Review date

Before adding authentication or exposing the registry outside local development.
