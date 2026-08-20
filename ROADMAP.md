# REVERSE — V1 ROADMAP

## Phase 0 — Foundation
Next.js, FastAPI, PostgreSQL, Redis, environment configuration, health endpoints, frontend/backend communication, tests, local setup.

Exit: frontend/backend/database/Redis work and tests pass.

## Phase 1 — Google Authentication
Google OAuth, secure token handling, minimum scopes, connection status, test account.

## Phase 2 — Task System
Task schema, lifecycle, persistence, task UI, execution events.

## Phase 3 — Interpreter + Planner
Goal interpretation, structured task, success criteria, initial plan, dependency graph, human approval where appropriate.

## Phase 4 — Gmail Agent
Gmail search, retrieval, attachment detection, typed tools, bounded retries.

## Phase 5 — Invoice/PDF Extraction
Invoice detection, PDF extraction, OCR fallback, structured schema, confidence, validation.

## Phase 6 — Sheets Agent
Sheet selection, row creation/update, structured write, independent verification.

## Phase 7 — Summary + Email
Summary generation, Gmail send, permission/risk checks, send verification.

Exit: killer workflow works end-to-end on a test account.

## Phase 8 — Dynamic Multi-Agent Collaboration
Agent selection, sub-agent spawning, structured communication, shared task memory, safe parallel execution.

## Phase 9 — Human Learning Loop
Failure diagnosis, human correction, experience capture, retrieval, reuse.

## Phase 10 — Voice + More Google Apps
Voice input, Drive, Docs, Calendar, broader tasks.
