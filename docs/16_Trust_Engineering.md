# Trust Engineering

## Status

Proposed foundation document.

## Goal

Turn the product's trust-first promise into engineering practices that users can feel: honest claims, predictable behavior, restrained data collection, reliable servers, and transparent changes.

## Trust principles

- Be clear about what the VPN does and does not protect.
- Do not claim anonymity beyond what the product can genuinely provide.
- Do not use fake security language.
- Do not manipulate traffic for advertising.
- Do not sell user data.
- Keep the app simple and calm.
- Make reliability a product feature.

## Critical requirements

- Privacy policy must match actual data collection.
- Store privacy disclosures must match actual SDKs and telemetry.
- Premium users must never see ads.
- Free users must not see ads before connecting or while connected.
- Any analytics event must be reviewed for privacy risk before implementation.
- Any new SDK must be reviewed for data collection and security impact.
- Incidents that affect privacy, billing, or VPN access must have a response process.

## Important requirements

- Publish clear explanations of free vs premium differences.
- Explain server/location selection without implying impossible guarantees.
- Use clear connection states and failure messages.
- Maintain release notes for privacy-affecting changes.
- Provide support contact and refund/support process.
- Avoid dark patterns in subscription prompts.
- Make opt-in choices explicit where practical.

## Nice-to-Have requirements

- Public status page after launch.
- Public security contact.
- Transparency report after the product has meaningful operations.
- Independent audit or review once the architecture stabilizes.

## Claims review checklist

Before adding marketing, store listing, or in-app security copy, verify:

- Can engineering prove the claim?
- Does the claim depend on user behavior or platform limitations?
- Does the claim conflict with logs, analytics, ads, or third-party SDKs?
- Is the claim clear to non-technical users?
- Would the claim still be true during degraded service?

## Open questions

- What public claims are acceptable for MVP?
- Will the product publish a warrant canary, transparency report, or audit later?
- What is the approval process for privacy-affecting SDKs?
- Who owns incident communication?
