# VPN Platform Backend

Backend workspace for the VPN platform Control Plane.

## Current scope

- NestJS Control Plane application.
- PostgreSQL and Redis local services through Docker Compose.
- Prisma configured without data models.
- Health endpoint only.
- Module shells only; no authentication, business logic, VPN configuration issuance, or database schema yet.

## Run locally

Prerequisites:

- Node.js 22 or newer.
- npm.
- Docker Desktop or another Docker Compose-compatible runtime.

```bash
npm install
npm run docker:up
npm run prisma:generate
npm run start:dev
```

On Windows PowerShell, use:

```powershell
npm.cmd install
npm.cmd run docker:up
npm.cmd run prisma:generate
npm.cmd run start:dev
```

Health check:

```bash
curl http://localhost:3000/health
```

Swagger:

```text
http://localhost:3000/docs
```

Swagger is enabled by default outside production through `SWAGGER_ENABLED=true`.
Set `SWAGGER_ENABLED=false` or `NODE_ENV=production` to disable it.

## Anonymous device registration

Register a device before VPN configuration issuance:

```bash
curl -X POST http://localhost:3000/api/v1/devices/register \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "ANDROID",
    "appVersion": "1.0.0",
    "installId": "0194f7f6-1f7d-7357-99b7-4aaf30adfc61"
  }'
```

The endpoint returns an anonymous `identityId`, `deviceId`,
`devicePublicId`, `deviceStatus`, and `identityStatus`. It does not require or
collect email, password, phone number, advertising ID, location, installed apps,
or traffic data.

## Verification

```bash
npm test
npm run build
npm run prisma:validate
npm run prisma:generate
```

## Docker Compose

The local Compose file intentionally starts only PostgreSQL and Redis.
Application containers should be added only when the deployment workflow is approved.

```bash
npm run docker:up
npm run docker:down
```

The default Docker scripts use `.env.example` so they work on a fresh checkout.
To use local overrides after copying `.env.example` to `.env`, run:

```bash
docker compose --env-file .env -f docker/docker-compose.yml up -d
```

## Important boundaries

- Do not add business logic without an accepted EDR.
- Do not hardcode VPN credentials, peer configs, or secrets.
- Keep native VPN tunnel behavior outside the backend.
- Keep API responses consistent through the shared response interceptor.
- Keep feature modules independent; share cross-cutting infrastructure through `common`.
