# Leak Prevention Strategy

## Status

Proposed foundation document. Platform behavior must be validated with Android and iOS proof-of-concepts.

## Goal

Prevent user traffic from unexpectedly leaving the VPN tunnel, especially during connection changes, reconnects, app lifecycle events, and tunnel failures.

## Leak types

- DNS leaks.
- IPv6 leaks.
- Traffic during reconnect.
- Traffic after tunnel crash or service termination.
- Captive portal edge cases.
- Split-tunnel mistakes.
- Platform permission or entitlement failure.
- Incorrect route configuration.

## Critical requirements

- Define Android and iOS tunnel failure behavior before MVP.
- Test Wi-Fi to mobile data transitions.
- Test mobile data to Wi-Fi transitions.
- Test airplane mode, sleep/wake, device reboot, app kill, and low battery mode.
- Ensure DNS routing matches the active VPN policy.
- Decide IPv6 support or blocking policy explicitly.
- Do not silently report "connected" unless traffic routing is actually established.
- Expose clear native state transitions to Flutter.

## Important requirements

- Build a connection state machine with at least:
  - disconnected
  - requesting permission
  - connecting
  - connected
  - reconnecting
  - disconnecting
  - failed
  - blocked or permission denied
- Provide user-safe error messages without leaking sensitive config details.
- Detect stale server/config conditions and request fresh config.
- Disable unhealthy servers from auto-selection.
- Validate DNS behavior on both platforms.
- Record privacy-safe failure categories for reliability improvement.

## Nice-to-Have requirements

- User-visible "block traffic if VPN drops" option if platform support allows.
- Automated leak test suite in pre-release testing.
- Regional test matrix across common networks and carriers.

## Platform notes

### Android

- Validate `VpnService` lifecycle behavior.
- Research always-on VPN and block-without-VPN compatibility.
- Handle permission revocation and service termination explicitly.

### iOS

- Validate Packet Tunnel lifecycle and reconnect behavior.
- Research Network Extension entitlement constraints.
- Test behavior when the containing app is killed or updated.

## Open questions

- Should IPv6 be supported at launch or blocked until fully validated?
- Will the MVP expose a kill-switch style setting or rely on platform defaults?
- What DNS resolver strategy is acceptable for privacy and reliability?
- Is split tunneling out of scope for MVP?
