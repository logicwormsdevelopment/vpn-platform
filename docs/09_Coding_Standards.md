# Coding Standards

## General principles

- Prefer simple, explicit code.
- Avoid clever abstractions before the pattern is proven.
- Keep user-facing flows fast and clear.
- Keep sensitive logic server-side where practical.
- Document non-obvious decisions.

## Flutter

- Feature-first structure once app implementation begins.
- Keep UI widgets small and composable.
- Keep platform channel boundaries explicit.
- Avoid putting native VPN lifecycle logic in Flutter.
- Centralize connection state handling.
- Use clear loading, connected, disconnected, error, and reconnecting states.

## Android

- Kotlin for native VPN module.
- Keep VPN service lifecycle isolated.
- Handle network change, permission, app backgrounding, and service termination explicitly.
- Avoid long-lived credentials in app storage.

## iOS

- Swift for Network Extension / Packet Tunnel logic.
- Keep extension code minimal and auditable.
- Separate app UI from tunnel provider logic.
- Document entitlement and provisioning requirements.

## Backend

- Validate subscription access server-side.
- Rate-limit free usage and config issuance.
- Avoid logging sensitive traffic information.
- Add structured operational logs without content tracking.
- Design APIs with explicit error responses.

## Testing

Testing plans must cover:

- First install
- Connect/disconnect
- Network change
- Server unavailable
- Expired subscription
- Free server overload
- App kill/restart
- Device reboot
- Slow network
- No internet

## Security

- No secrets in Git.
- No production credentials in local config files.
- No private VPN server keys in mobile apps.
- No hidden data collection.
