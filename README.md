# Portfolio OS

A full-stack, production-grade developer portfolio with a public marketing site, an authenticated admin CMS, and a typed REST API.

> Frontend: **Next.js 14** · **TypeScript** · **TailwindCSS** · **Framer Motion** · **react-three-fiber**
> Backend: **FastAPI** · **PostgreSQL** · **SQLAlchemy 2.0** · **Alembic** · **JWT** · **Docker**

---

## Why this exists

Most developer portfolios are static HTML. This one ships with:

- A **headless CMS** — every section (projects, skills, services, hero copy, social links) is editable through a protected `/admin` UI; no redeploys.
- A **typed API contract** end to end — Pydantic schemas on the backend, mirrored TypeScript types on the frontend.
- **3D / motion** built into the landing page (Three.js neural canvas, scroll progress, custom cursor, animated sections) without sacrificing first-paint performance.
- **Production infrastructure** — one `docker compose up` brings up Postgres + the API and seeds initial data.

---

## Repo layout

```
portfolio/
├── backend/                   FastAPI service
│   ├── app/
│   │   ├── api/v1/endpoints/  auth, portfolio, projects, skills, services, media
│   │   ├── core/              config, security (JWT, bcrypt)
│   │   ├── crud/              data-access layer
│   │   ├── db/                SQLAlchemy base + session
│   │   ├── models/            ORM models
│   │   ├── schemas/           Pydantic request/response schemas
│   │   ├── initial_data/seed.py
│   │   └── main.py
│   ├── alembic/               migrations
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── requirements.txt
│
└── frontend/                  Next.js 14 (App Router)
    ├── src/
    │   ├── app/               public site + /admin CMS
    │   ├── components/        Hero, Sections, NeuralCanvas, Cursor, ScrollProgress, ...
    │   ├── lib/api.ts         typed API client
    │   ├── store/             Zustand store
    │   └── types/             shared TypeScript types
    ├── next.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Quick start

### Option A — Docker (recommended)

```bash
cd backend
cp .env.example .env             # edit SECRET_KEY for production
docker compose up --build        # Postgres + API + auto-migrate + seed
```

- API: <http://localhost:8000>
- Swagger docs: <http://localhost:8000/docs>

Then in another terminal:

```bash
cd frontend
npm install
npm run dev                      # http://localhost:3000
```

### Option B — manual

```bash
# Backend
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
python -m app.initial_data.seed
uvicorn app.main:app --reload --port 8000

# Frontend
cd ../frontend
npm install
npm run dev
```

### Default admin credentials (change after first login)

```
username: admin
password: admin123
```

---

## API surface

All endpoints are versioned under `/api/v1`.

| Resource | Endpoints |
|----------|-----------|
| **Auth** | `POST /auth/login` · `GET /auth/me` |
| **Portfolio** | `GET /portfolio` (single composite payload for the public site) |
| **Projects** | `GET /projects` · `POST /projects` · `PUT /projects/{id}` · `DELETE /projects/{id}` |
| **Skills** | `GET /skills` · `POST /skills` · `PUT /skills/{id}` · `DELETE /skills/{id}` |
| **Services** | `GET /services` · `POST /services` · `PUT /services/{id}` · `DELETE /services/{id}` |
| **Media** | `POST /media/avatar` · `POST /media/cv` |

Full schema and request/response models live at `/docs` (Swagger UI) and `/redoc`.

---

## Notable implementation details

- **JWT auth** with bcrypt-hashed passwords; access token expiry configurable via `ACCESS_TOKEN_EXPIRE_MINUTES`.
- **File uploads** validated by content-type and size, stored under `backend/uploads/` (volume-mounted in Docker).
- **Alembic migrations** are first-class — schema changes ship as proper revisions, not dropped tables.
- **Optimistic public render** — the frontend ships a `FALLBACK` payload baked into the page so the marketing site is fully usable even before the API responds (or if it's down).
- **IP-gated admin entry** on the public landing (optional, via `NEXT_PUBLIC_ADMIN_IP`) keeps the admin link hidden from public traffic.

---

## Environment variables

### Backend (`backend/.env`)

| Var | Default | Notes |
|-----|---------|-------|
| `DATABASE_URL` | `postgresql://postgres:postgres@db:5432/portfolio` | |
| `SECRET_KEY` | _(required, change for prod)_ | JWT signing key |
| `ALGORITHM` | `HS256` | |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `10080` | 7 days |

### Frontend (`frontend/.env.local`)

| Var | Notes |
|-----|-------|
| `NEXT_PUBLIC_API_URL` | e.g. `http://localhost:8000/api/v1` |
| `NEXT_PUBLIC_ADMIN_IP` | _(optional)_ — IP that should see the hidden admin link |

---

## License

MIT
