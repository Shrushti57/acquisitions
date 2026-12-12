# Acquisitions API – Docker + Neon Setup

## Prerequisites

- Docker + Docker Compose
- Neon project (cloud) already created
- Neon API key and project ID

## Environment Setup

Copy and edit these files:

- `.env.development.example` -> `.env.development`
- `.env.production.example` -> `.env.production` (or use your secret manager in real prod)

### .env.development

- Uses Neon Local via Docker:
  - `DATABASE_URL=postgres://neon:npg@neon-local:5432/acquisitions?sslmode=no-verify`
- Includes `NEON_API_KEY` and `NEON_PROJECT_ID` so Neon Local can create ephemeral branches.

### .env.production

- Uses direct Neon Cloud URL (`*.neon.tech`).
- No Neon Local; app connects straight to Neon Cloud.

## Local Development (Neon Local)

```bash
docker compose -f docker-compose.dev.yml up --build
```

- Starts:
  - `neon-local` on port 5432
  - `acquisitions-app-dev` on `http://localhost:3000`

Run DB migrations (in the app container):

```bash
docker compose -f docker-compose.dev.yml exec app npm run db:migrate
```

Then test:

- `GET http://localhost:3000/health`
- `POST http://localhost:3000/api/auth/sign-up`
- `POST http://localhost:3000/api/auth/sign-in`
- `POST http://localhost:3000/api/auth/sign-out`

## Production Deployment (Neon Cloud)

1. Build and push the image:

```bash
docker build -t your-docker-registry/acquisitions:latest .
docker push your-docker-registry/acquisitions:latest
```

2. Ensure env vars (or `.env.production`) contain:

- `DATABASE_URL` – Neon Cloud connection string
- `JWT_SECRET` – strong random secret
- `NODE_ENV=production`

3. Start with:

```bash
docker compose -f docker-compose.prod.yml up -d
```

The app will connect directly to Neon Cloud; Neon Local is only used in development.
