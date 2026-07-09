# VPN Platform Documentation Index

This documentation folder is the source of truth for the VPN platform.

## Foundation documents

1. `01_Product_Vision.md` - product goals, target users, monetization philosophy, trust principles.
2. `02_Architecture_Foundation.md` - high-level system architecture and platform direction.
3. `03_Technology_Stack.md` - proposed stack and open decisions.
4. `04_Risk_Assessment.md` - early technical, compliance, privacy, business, and operational risks.
5. `05_Privacy_And_Trust_Strategy.md` - data minimization, no-logs approach, user trust model.
6. `06_Store_Compliance_Checklist.md` - Android and iOS policy areas to verify before implementation.
7. `07_MVP_Roadmap.md` - phased delivery plan.
8. `08_Git_Workflow.md` - branch, commit, PR, and release rules.
9. `09_Coding_Standards.md` - engineering standards for the monorepo.
10. `10_Threat_Model.md` - security threats, abuse cases, trust boundaries, and required mitigations.
11. `11_VPN_Config_And_Key_Lifecycle.md` - proposed config issuance, peer key, expiry, rotation, and revocation rules.
12. `12_Operational_No_Logs_Policy.md` - practical no-logs boundaries, allowed operational data, retention, and access rules.
13. `13_Identity_And_Subscription_Model.md` - proposed device, account, subscription, restore, and entitlement model.
14. `14_Leak_Prevention_Strategy.md` - DNS, IPv6, reconnect, tunnel failure, and captive portal leak prevention requirements.
15. `15_Infrastructure_Security.md` - VPN node, backend, secret, admin, and deployment security requirements.
16. `16_Trust_Engineering.md` - trust-building engineering practices, transparency, claims, analytics, ads, and incident response.
17. `17_Performance_Budget.md` - proposed app, backend, connection, and server performance budgets.
18. `18_Server_Quality_Standard.md` - server health, load, capacity, region, and retirement standards.
19. `edr/` - Engineering Decision Records.

## Milestone 1 expected EDRs

- EDR-001: Flutter plus native VPN modules.
- EDR-002: VPN protocol selection. See `edr/EDR-002_VPN_Protocol_Selection.md` (Accepted).
- EDR-003: Backend stack.
- EDR-004: Server architecture.
- EDR-005: Subscription and identity model.
- EDR-006: VPN config and key lifecycle.
- EDR-007: Operational no-logs and observability.
- EDR-008: Leak prevention posture.
- EDR-009: Infrastructure security baseline.

## Rule

Code follows these documents. If implementation requires a different direction, update the relevant document or create a new EDR before changing code.
