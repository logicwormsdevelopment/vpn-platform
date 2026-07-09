# EDR-002: VPN Protocol Selection

## Status

Accepted

## Date

2026-07-09

## Context

The VPN platform needs an MVP protocol for Android and iOS that supports:

- A simple one-tap connection flow.
- Flutter shared UI with native Android and iOS VPN modules.
- Backend-issued VPN configs.
- Free and premium server pools.
- Privacy-by-design and operational no-logs constraints.
- Good mobile reconnect behavior across Wi-Fi and mobile data.
- Low battery and performance overhead.
- Maintainable server operations.
- Future desktop expansion.

The MVP should not overbuild multiple protocol stacks before the core mobile tunnel lifecycle, config issuance model, server quality model, and subscription entitlement model are proven.

## Options considered

### WireGuard

Pros:

- Strong fit for fast, simple mobile VPN connections.
- Small and modern protocol design with a comparatively small audit surface.
- Simple public-key peer model aligns with backend-issued configs.
- Good expected battery and performance profile.
- Built-in roaming behavior is useful for Wi-Fi and mobile network changes.
- Cross-platform path exists for Android, iOS, Windows, macOS, and Linux.
- Server pool management can be kept explicit and understandable.

Cons:

- Uses UDP, so it can be blocked or degraded on restrictive networks.
- Censorship resistance and obfuscation are not solved by plain WireGuard.
- Static peer identity and tunnel IP assignment can create privacy risks if lifecycle is poorly designed.
- Dynamic peer issuance, expiry, and revocation must be built around the protocol.

### OpenVPN

Pros:

- Mature and widely deployed.
- Supports UDP and TCP, which may help in restrictive networks.
- Flexible authentication and certificate management options.
- Broad desktop and router ecosystem.

Cons:

- Heavier mobile implementation and operational footprint.
- Generally less attractive for fast one-tap mobile UX than WireGuard.
- More complex config, certificate, and server management.
- Larger implementation and configuration surface increases maintenance burden.
- TCP fallback may work around some blocks but can reduce performance.

### IKEv2/IPsec

Pros:

- Mature standards-based protocol family.
- Strong platform support, especially on Apple platforms.
- MOBIKE is designed for mobility and multihoming.
- Good enterprise and OS-native compatibility story.

Cons:

- More complex protocol and policy surface than WireGuard.
- Server setup, proposals, certificates, EAP/PSK choices, and NAT traversal add operational complexity.
- Less aligned with a simple backend-issued short-lived consumer config model.
- App-level behavior may vary by platform APIs and OS versions.
- Not the best first protocol for a trust-first consumer MVP where simplicity is a priority.

## Decision

Use WireGuard as the MVP VPN protocol.

Do not implement OpenVPN or IKEv2/IPsec in MVP.

Keep the architecture protocol-replaceable enough to support a fallback protocol later.

Research fallback separately only if target markets, launch requirements, or production data show a real need.

## Reasoning

WireGuard best matches the product and engineering direction:

- It supports a fast, simple, one-tap user experience.
- It keeps the first mobile implementation focused.
- It aligns with native Android and iOS tunnel lifecycle ownership.
- It works well with backend-issued configs and server-side entitlement checks.
- It should be easier to operate across free and premium server pools.
- It has a cleaner audit and maintenance profile than OpenVPN or IKEv2/IPsec.
- It provides a credible path to future desktop support.

OpenVPN is valuable as a possible future fallback for networks that block UDP or plain WireGuard, but it should not be included before the MVP proves the core platform.

IKEv2/IPsec is mature and useful in some enterprise or platform-native cases, but its operational complexity is not justified for the first consumer MVP.

## Risks

### Critical

- UDP blocking or censorship can prevent plain WireGuard from connecting.
- Poor peer lifecycle design can create long-lived, reusable, or privacy-risky configs.
- Network transitions can still leak traffic if platform tunnel behavior is not tested and controlled.

### Important

- Dynamic peer issuance and revocation add backend and server automation requirements.
- WireGuard server inventory must be backend-controlled, not hardcoded into apps.
- Tunnel IP assignment could become a stable tracking signal if not designed carefully.
- Supporting only WireGuard may exclude some users on restrictive networks.

### Nice to Have

- Future fallback support may require additional UX, server, and support complexity.

## Mitigations

- Build Android and iOS WireGuard proof-of-concepts before full product UI.
- Test Wi-Fi to mobile data, mobile data to Wi-Fi, sleep/wake, app kill, device reboot, airplane mode, DNS behavior, and IPv6 behavior.
- Use backend-issued configs with expiry and revocation.
- Do not hardcode production server credentials or reusable peer configs in the app.
- Keep Flutter isolated from protocol-specific config details.
- Track privacy-safe connection failure categories to identify if fallback becomes necessary.
- Revisit fallback protocol research before entering markets with known VPN blocking.
- Consider obfuscated WireGuard, WireGuard over QUIC/MASQUE-style transport, or OpenVPN TCP/443 as future fallback candidates if evidence supports the need.

## Consequences

What becomes easier:

- MVP scope is smaller and clearer.
- Native mobile tunnel modules can focus on one protocol.
- Server pool and config issuance design can start from one peer model.
- Performance and battery targets are more achievable.
- Security review scope is smaller.

What becomes harder:

- Plain MVP may not work well in networks that block UDP or identify WireGuard traffic.
- Fallback support will require a later EDR and additional implementation.
- Peer lifecycle, tunnel IP assignment, revocation, and privacy controls must be designed carefully.

## Open questions

- Should WireGuard peer private keys be generated on-device, backend-side, or by a dedicated key service?
- What should the config lifetime be for free users and premium users?
- How many active devices should one premium subscription allow?
- Should MVP support IPv6 fully or block IPv6 until validated?
- What DNS resolver strategy should be used?
- Which target markets require censorship-resistant fallback at launch?
- If fallback is needed, should the first candidate be obfuscated WireGuard or OpenVPN TCP/443?
- How should tunnel IP assignment avoid becoming a stable tracking identifier?

## Review trigger

Review this decision when any of the following occurs:

- Android or iOS proof-of-concept shows unacceptable WireGuard tunnel lifecycle behavior.
- Target launch markets require censorship resistance or UDP-blocking workarounds.
- Production data shows a meaningful connection failure rate caused by protocol blocking.
- Server operations show peer lifecycle or revocation complexity is higher than expected.
- A major platform policy or API change affects WireGuard-based VPN apps.
- The project begins desktop client architecture work.
