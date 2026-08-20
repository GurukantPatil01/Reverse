# REVERSE — ARCHITECTURE RULES

- Frontend: Next.js + TypeScript + Tailwind + shadcn/ui + React Flow.
- Backend: Python + FastAPI + Pydantic.
- Orchestration: LangGraph; LangChain selectively.
- Durable data: PostgreSQL + pgvector.
- Transient infrastructure: Redis.
- Integrations: Google APIs first; Playwright fallback.
- All external side effects pass through the execution layer.
- Agents use structured communication and shared task state.
- Agents may spawn sub-agents when task complexity requires it.
- Dependency graphs represent task operations.
- Independent operations may run in parallel when safe.
- Human interruption preserves task state for resumption.
- Avoid Kubernetes, Kafka, and unnecessary microservices in V1.
