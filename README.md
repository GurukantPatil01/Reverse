# REVERSE — Phase 0 Foundation

REVERSE is an autonomous collaborative AI system foundation built with a modular Next.js frontend, FastAPI backend, PostgreSQL (pgvector-ready), and Redis transient infrastructure.

---

## Architecture Overview

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Backend**: Python 3.10+, FastAPI, Pydantic v2, SQLAlchemy (asyncio), asyncpg
- **Database**: PostgreSQL 16 (pgvector-ready container image)
- **Transient Infrastructure**: Redis 7
- **Development Tooling**: Docker Compose, Pytest, Uvicorn

---

## Prerequisites

- **Python**: `3.10` or higher
- **Node.js**: `v18` or higher (`v22` recommended)
- **Docker & Docker Compose**: Installed and running

---

## Local Quickstart Guide

### 1. Environment Setup

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

### 2. Start PostgreSQL & Redis Services

Launch background PostgreSQL (pgvector) and Redis containers using Docker Compose:

```bash
docker compose up -d
```

Verify running containers:

```bash
docker ps
```

---

### 3. Start Backend API Server

Navigate to the `backend/` directory, set up a virtual environment, and install dependencies:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Run FastAPI server with Uvicorn:

```bash
uvicorn app.main:app --reload --port 8000
```

The API will be live at `http://localhost:8000`.

#### API Endpoints:
- `GET /health` — Liveness check endpoint returning basic operational status.
- `GET /api/v1/status` — Readiness endpoint probing live PostgreSQL database & Redis connectivity with latency diagnostics.

---

### 4. Start Next.js Frontend

In a separate terminal, navigate to the `frontend/` directory and install dependencies:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser to view the **REVERSE System Infrastructure Status Dashboard**.

---

## Testing & Quality Verification

### Run Backend Test Suite

```bash
cd backend
.venv/bin/pytest -v
```

### Run Frontend Type Checking & Build

```bash
cd frontend
npm run type-check
npm run build
```

---

## Project Structure

```
Reverse/
├── docker-compose.yml          # PostgreSQL & Redis container setup
├── .env.example                # Environment configuration template
├── README.md                   # Development & operational instructions
├── backend/
│   ├── app/
│   │   ├── main.py             # FastAPI entrypoint & exception handlers
│   │   ├── api/
│   │   │   └── health.py       # Liveness (/health) & readiness (/api/v1/status)
│   │   ├── core/
│   │   │   ├── config.py       # Pydantic environment settings loader
│   │   │   ├── db.py           # PostgreSQL async engine & health check
│   │   │   ├── logging.py      # Structured JSON & console logger
│   │   │   └── redis.py        # Redis asyncio client & health probe
│   │   └── schemas/
│   │       └── health.py       # Health & system status response models
│   └── tests/
│       ├── test_health.py      # Health API endpoint tests
│       ├── test_db.py          # PostgreSQL health probe tests
│       └── test_redis.py       # Redis ping health probe tests
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx      # Root layout
    │   │   ├── page.tsx        # Dashboard home page
    │   │   └── globals.css     # Tailwind imports & CSS variable tokens
    │   ├── components/
    │   │   └── HealthMonitor.tsx # Realtime infrastructure health monitor
    │   └── lib/
    │       └── api.ts          # Typed HTTP fetch client for FastAPI
```
