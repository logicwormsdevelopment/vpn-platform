# Architecture Foundation

## Initial recommendation

Use Flutter for shared UI and product logic, with native VPN modules for each platform.

## High-level architecture

```text
Mobile App (Flutter)
  ├─ Shared UI
  ├─ Server list
  ├─ Subscription UI
  ├─ Settings
  ├─ Analytics events
  └─ Platform channel bridge

Android Native Layer (Kotlin)
  └─ VPN tunnel lifecycle and OS integration

iOS Native Layer (Swift)
  └─ Network Extension / Packet Tunnel lifecycle

Backend API
  ├─ Device identity
  ├─ User/account system
  ├─ Subscription verification
  ├─ Server inventory
  ├─ Server health/load model
  ├─ VPN config issuance
  └─ Abuse/rate limiting

Infrastructure
  ├─ VPN servers
  ├─ Monitoring
  ├─ Logs and metrics
  ├─ Secret management
  └─ Deployment automation
```

## Why Flutter + native VPN modules

- Shared UI and product experience.
- Lower maintenance cost than two fully native apps.
- Native performance for VPN tunnel operations.
- Platform-specific OS behavior remains in native code.

## Non-negotiable architecture rules

- Do not hardcode server private keys or long-lived credentials in the app.
- Do not let the app decide premium access without backend verification.
- Do not collect browsing history, DNS history, packet contents, or destination URLs.
- Do not couple the Flutter UI directly to protocol-specific config details.
- Keep protocol implementation replaceable enough to support future alternatives if required.

## Open decisions

- Final VPN protocol strategy.
- Backend stack.
- Database.
- Admin panel stack.
- Observability stack.
- Subscription receipt verification model.
- Server provisioning automation.

Each major decision must be captured in `docs/edr/`.
