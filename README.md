# OCR Platform

Phase 1: auth + seeded dashboard. OCR and file storage come in Phase 2.

## Prerequisites

- Docker & Docker Compose
- Node.js 20+ and [pnpm](https://pnpm.io/) (for frontend)

## Quick start (Step 1 — backend scaffold)

```bash
cp .env.example .env
docker compose up --build
```

API health check: [http://localhost:8000/health](http://localhost:8000/health)

API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

## Auth endpoints (Step 2)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Create account, returns JWT |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Current user (requires Bearer token) |
| GET | `/api/documents` | List current user's documents (requires Bearer token) |
| POST | `/api/documents` | Upload an image (JPEG, PNG, WebP, GIF — max 10 MB) |
| GET | `/api/documents/{id}/file` | Download uploaded file (requires Bearer token) |

```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

## Run migrations

```bash
docker compose exec api alembic upgrade head
```

## Seed demo data (Step 4)

Creates two users and sample documents. Idempotent — safe to run multiple times.

| Email | Password | Name |
|-------|----------|------|
| `hleond20@gmail.com` | `12345678` | harold |
| `demo@example.com` | `demo1234` | Demo User |
| `other@example.com` | `demo1234` | Other User |

```bash
docker compose exec api python -m app.seeds
```

Demo user gets 10 documents (mixed statuses). Second user gets 2 documents (for isolation testing).

```bash
# Login as demo user and list documents
curl -s -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo1234"}'
```

## Frontend (Step 5)

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

App: [http://localhost:5173/login](http://localhost:5173/login)

| Route | Access |
|-------|--------|
| `/` | Redirects to `/login` |
| `/login` | Sign in |
| `/register` | Create account |
| `/dashboard` | Protected (requires login) — document cards from seeded data |
