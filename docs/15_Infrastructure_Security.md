# Infrastructure Security

## Status

Proposed foundation document. Final implementation details require infrastructure and backend EDRs.

## Goal

Protect VPN nodes, backend services, secrets, admin access, deployment systems, and operational data with simple, maintainable controls.

## Scope

- VPN servers.
- Backend API.
- Databases and caches.
- Admin tooling.
- Monitoring and logging.
- CI/CD and deployment automation.
- Cloud or VPS provider accounts.
- Secrets and signing material.

## Critical requirements

- Store secrets in a secret manager or environment-specific secure store, not in Git.
- Use least-privilege access for services and operators.
- Require MFA for production infrastructure and admin accounts.
- Keep production VPN server private keys controlled and auditable.
- Harden VPN nodes before handling real users.
- Restrict SSH or administrative access.
- Maintain a process for emergency server disablement.
- Patch operating systems and core services on a defined cadence.
- Keep production, staging, and development separated.

## Important requirements

- Use immutable or repeatable provisioning where practical.
- Maintain server inventory with ownership, region, tier, status, and version.
- Log admin actions without logging user traffic content.
- Back up critical backend data and test restore procedures.
- Monitor certificate and domain expiry.
- Use firewall rules with default-deny posture where practical.
- Rotate credentials after personnel or provider changes.
- Scan images, dependencies, and IaC for known vulnerabilities.

## Nice-to-Have requirements

- Infrastructure as Code after the architecture is proven.
- Just-in-time production access.
- Hardware-backed key storage for highly sensitive signing keys.
- Independent security review before public launch.

## Deployment safety

- Deploy backend changes through CI/CD after tests pass.
- Roll out server changes gradually.
- Drain VPN nodes before destructive maintenance.
- Keep rollback instructions for backend and VPN node releases.
- Never deploy directly from a developer laptop to production once CI/CD exists.

## Open questions

- Which cloud/VPS providers are acceptable for VPN nodes?
- What regions are required for MVP?
- Which secret manager will be used?
- What baseline OS image and hardening standard should be adopted?
- What is the minimum acceptable backup and disaster recovery posture?
