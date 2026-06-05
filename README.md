# OCR Platform

Phase 1: auth + seeded dashboard. OCR and file storage come in Phase 2.

## Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for frontend, later steps)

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

## Run migrations (after models are added in later steps)

```bash
docker compose exec api alembic revision --autogenerate -m "description"
docker compose exec api alembic upgrade head
```
