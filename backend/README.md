# Portfolio OS — Backend

Full-featured FastAPI backend with PostgreSQL database for Portfolio OS.

## Features

- **FastAPI** with automatic API documentation
- **PostgreSQL** database with SQLAlchemy ORM
- **Alembic** migrations
- **JWT Authentication** with bcrypt
- **File Uploads** for avatars, CVs, and project images
- **Docker Compose** for easy local development
- **Seed Data** script to populate initial data

## Quick Start

### Using Docker Compose (Recommended)

```bash
# Start everything (PostgreSQL + API)
docker-compose up --build

# API will be available at: http://localhost:8000
# Docs at: http://localhost:8000/docs
# Database at: localhost:5432
```

### Manual Setup

```bash
# 1. Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate  # Windows

# 2. Install dependencies
pip install -r requirements.txt

# 3. Set up PostgreSQL and update .env
# DATABASE_URL=postgresql://user:pass@localhost:5432/portfolio

# 4. Run migrations
alembic upgrade head

# 5. Seed data
python -m app.initial_data.seed

# 6. Start server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/portfolio` | GET | Get all portfolio data |
| `/api/v1/auth/login` | POST | Login (OAuth2 form) |
| `/api/v1/auth/me` | GET | Get current user |
| `/api/v1/projects` | GET/POST | List/Create projects |
| `/api/v1/projects/{id}` | PUT/DELETE | Update/Delete project |
| `/api/v1/skills` | GET/POST | List/Create skills |
| `/api/v1/skills/{id}` | PUT/DELETE | Update/Delete skill |
| `/api/v1/services` | GET/POST | List/Create services |
| `/api/v1/services/{id}` | PUT/DELETE | Update/Delete service |
| `/api/v1/media/avatar` | POST | Upload avatar |
| `/api/v1/media/cv` | POST | Upload CV |

## Default Credentials

- **Username:** `admin`
- **Password:** `admin123`

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `SECRET_KEY` | JWT secret key |
| `ALGORITHM` | JWT algorithm (default: HS256) |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Token expiry (default: 10080 = 7 days) |
