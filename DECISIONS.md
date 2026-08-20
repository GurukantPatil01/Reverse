# REVERSE — ARCHITECTURAL DECISIONS

## ADR-001 — Modular V1
Use a modular application rather than a large microservice fleet. REVERSE is being built by one developer.

## ADR-002 — LangGraph
LangGraph is the orchestration/runtime layer for stateful, resumable task and agent graphs.

## ADR-003 — LangChain selective
Use LangChain where it reduces complexity; do not force it into every module.

## ADR-004 — API first
Use official Google APIs before browser automation.

## ADR-005 — Execution boundary
Agents propose actions; the execution layer performs them and returns results for verification.

## ADR-006 — Dynamic agents
Agent count is task-dependent. Agents can spawn sub-agents.

## ADR-007 — Human collaboration
The system may pause and ask the human when it cannot safely or confidently decide.

## ADR-008 — V1 learning
Use experience and human corrections rather than training a traditional RL policy.

## ADR-009 — Data
PostgreSQL is durable truth; pgvector supports semantic memory; Redis is transient.

## ADR-010 — Verification
Important outcomes must be verified.

## ADR-011 — Test accounts
Use dedicated Google test resources during development.

## ADR-012 — Vertical slices
Each phase must be working, tested, verified, and committed before the next phase.
