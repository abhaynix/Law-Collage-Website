# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Project Overview

SSNLC Law College Website - a full-stack institutional website with Next.js frontend, Express.js backend, and Postgres database (Neon).

## Architecture

- **Frontend**: Next.js 14 with App Router (`client/src/app/`). Client-side components use "use client" directive.
- **Backend**: Express.js API server (`server/`) running on port 5000
- **Database**: Neon Postgres via Drizzle ORM + `pg` (pure JS). Schema in `server/src/db/schema.js`, SQL migrations in `server/drizzle/`. Records are serialized with `server/src/utils/serialize.js` so responses carry both `id` and `_id`.
- **Reverse Proxy**: Coolify (Traefik) — handles SSL termination, routing, and security headers
- **Deployment**: Docker Compose via Coolify with GitHub Actions CI/CD

### API Communication
Frontend calls backend via Next.js API proxy (`client/src/app/api/[...path]/route.js`) and `rewrites()` in `next.config.js` — proxies `/api/*` to internal backend `API_INTERNAL_URL` (`http://server:5000/api/*`) via the shared Docker network. The `NEXT_PUBLIC_API_URL` env var is set to `/api` for browser-side API calls, ensuring all requests route same-origin through Next.js without requiring external DNS for backend hostnames or exposing internal container URLs.

### Reverse Proxy (Traefik via Dokploy / Coolify)
- Traefik labels on the `client` service handle domain routing, TLS, and security headers
- All services run on the external Docker network (`dokploy-network` or `coolify`)
- SSL certificates are auto-managed by Traefik via Let's Encrypt
- `www.ssnlc.in` redirects to `ssnlc.in` via Traefik middleware

## Common Commands

```bash
# Client (Next.js)
cd client && npm install
npm run dev    # Development server on :3000
npm run build  # Production build
npm run lint   # Lint check

# Server (Express.js)
cd server && npm install
npm run dev    # Development with nodemon
npm start      # Production
npm run create-admin  # Create admin user (needs ADMIN_USERNAME / ADMIN_PASSWORD)
npm run db:generate   # Generate a SQL migration from src/db/schema.js (drizzle-kit)
npm run db:migrate    # Apply migrations (DIRECT_URL, falls back to DATABASE_URL)

# Docker (via Coolify or manual fallback)
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml logs -f
```

## Environment Variables

### Server (.env)
- `DATABASE_URL` - Neon pooled Postgres connection string (used by the API)
- `DIRECT_URL` - Neon direct (unpooled) connection string (used for migrations)
- `JWT_SECRET` - JWT signing secret
- `PORT` - Server port (default: 5000)
- `FRONTEND_URI` - Frontend URL for CORS and the admin CSRF origin check (comma-separated for several origins)
- `COOKIE_SECURE` - `true` in production; `false` only for local HTTP testing (admin session cookie `Secure` flag)
- `NODE_ENV` - production/development

### Client (.env)
- `NEXT_PUBLIC_API_URL` - Backend API URL

## Health Check
Server exposes `GET /api/health` returning `{status, uptime, timestamp, version}`.