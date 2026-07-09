# Initial Risk Assessment

## Technical risks

### VPN tunnel instability

Risk: VPN connection fails, drops during network changes, or does not recover after app backgrounding.

Mitigation:

- Build Android and iOS proof-of-concepts before full UI.
- Test Wi-Fi to mobile data transitions.
- Test app kill, device reboot, low battery mode, and airplane mode.
- Add connection state machine and clear error handling.

### iOS Network Extension complexity

Risk: iOS VPN implementation requires entitlement, extension packaging, background behavior, and App Store review compliance.

Mitigation:

- Validate iOS proof-of-concept early.
- Research current Apple requirements before implementation.
- Keep native iOS code isolated and well documented.

### Server overload

Risk: free servers become overloaded or abused, causing poor user experience.

Mitigation:

- Separate free and premium pools.
- Add load-aware server selection.
- Rate-limit free usage.
- Monitor CPU, bandwidth, active peers, and failures.

### Hardcoded configuration leakage

Risk: app reverse-engineering exposes server credentials or reusable configs.

Mitigation:

- Generate peer configs from backend.
- Use short-lived or revocable peer access where possible.
- Never ship private keys or admin credentials in the app.

## Business risks

### Aggressive ads damage trust

Risk: ads make the app feel cheap or unsafe.

Mitigation:

- No ads before connection.
- No ads during active VPN.
- No ads for premium users.
- Use ads only after trust and retention are proven.

### Free tier abuse costs too much

Risk: free users consume bandwidth without converting.

Mitigation:

- Limit locations, speed, or session duration for free users.
- Offer rewarded temporary upgrades later.
- Use abuse detection.

## Compliance risks

### Google Play VPN policy rejection

Mitigation:

- Research Play Store VPN declarations before implementation.
- Avoid traffic manipulation, hidden data collection, or misleading claims.

### Apple App Store rejection

Mitigation:

- Follow Network Extension requirements.
- Prepare clear review notes and privacy policy.
- Avoid unsupported or deceptive behavior.

## Privacy risks

### User distrust due to unclear data practices

Mitigation:

- Publish simple privacy policy.
- Collect minimal operational data only.
- Be explicit about what is and is not logged.

## Operational risks

### Lack of monitoring

Risk: servers fail silently and users churn.

Mitigation:

- Health checks from day one.
- Alerting for server downtime and overloaded nodes.
- Backend-driven server disable/enable.
