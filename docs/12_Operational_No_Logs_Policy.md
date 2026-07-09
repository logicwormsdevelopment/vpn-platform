# Operational No-Logs Policy

## Status

Proposed foundation document. This must be reconciled with the public Privacy Policy before launch.

## Goal

Define what "no logs" means operationally so engineering, support, analytics, infrastructure, and compliance do not accidentally collect sensitive user activity.

## Never collect

- Browsing history.
- DNS query history.
- Traffic payloads.
- Destination URLs.
- Full packet contents.
- User activity inside other apps.
- Per-site or per-domain usage history.
- Persistent records linking a user to destinations visited through the VPN.

## Allowed operational data

Collect only when needed for security, billing, support, abuse prevention, or reliability:

- Account or device identifier.
- Subscription status and entitlement tier.
- App version and OS version.
- Selected server or region.
- Connection success/failure events.
- Coarse connection timestamps needed for reliability and abuse controls.
- Aggregate bandwidth totals where required for limits.
- Crash logs with sensitive fields redacted.
- Abuse signals such as excessive config issuance or abnormal bandwidth use.
- Server health metrics such as CPU, memory, load, packet drops, and active peer count.

## Critical requirements

- No traffic content logging on VPN nodes.
- No DNS query logging unless a future EDR explicitly approves a privacy-preserving DNS feature.
- No request or response logging that includes issued VPN configs.
- No analytics event may include destination domains, URLs, packet metadata, or user traffic content.
- Production log access must be restricted and auditable.
- Retention periods must be defined before production launch.

## Important requirements

- Use structured logs with explicit allowlisted fields.
- Redact tokens, configs, device secrets, receipt payloads, and peer private keys.
- Separate operational metrics from user-level support records.
- Prefer aggregate metrics for server quality and capacity decisions.
- Document every third-party SDK that receives telemetry.
- Public privacy claims must match actual instrumentation.

## Proposed retention posture

- Security and audit events: retain only as long as needed for abuse investigation and compliance.
- Crash logs: retain only as long as needed to fix reliability issues.
- Aggregate server metrics: retain longer if not user-identifying.
- Support records: retain according to support policy and user deletion requirements.

Final retention windows require legal and product approval.

## Open questions

- What exact retention windows are acceptable for launch?
- Which crash reporting and analytics tools meet the privacy requirements?
- How will users request account deletion or data export where legally required?
- What operational data is required to enforce free-tier limits without harming trust?
