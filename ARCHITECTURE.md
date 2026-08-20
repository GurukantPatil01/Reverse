# REVERSE — ARCHITECTURE

## High-level
User → Next.js → FastAPI → Task Interpreter → Planner → Dependency Graph → Agent Orchestration → Execution Layer → Google APIs/Playwright → Verification → Result → Memory.

## Frontend
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Flow

Frontend handles task creation, status, agent activity, graph visualization, human input, and results. It must not directly execute Google operations.

## Backend
- Python
- FastAPI
- Pydantic

Backend handles API boundaries, task lifecycle, orchestration, execution coordination, persistence, human intervention, and realtime events.

## Agent layer
- LangGraph for stateful orchestration, checkpoints, conditional routing, parallel work, interrupts, and resumption.
- LangChain selectively for model/tool abstractions.

Do not put the entire application inside LangGraph.

## Data
- PostgreSQL: durable source of truth
- pgvector: semantic experience/memory retrieval
- Redis: transient coordination, queues, realtime fanout

Do not add another database without a demonstrated need.

## Agent model
Agents have identity, objective, capabilities, state, task scope, parent/child relationship, messages, actions, observations, confidence, and result.

Agents may spawn sub-agents.

## Communication
Use structured messages such as:
TASK_REQUEST, FINDING, PROPOSAL, QUESTION, EVIDENCE, DECISION, ACTION_REQUEST, ACTION_RESULT, FAILURE, VERIFICATION, HANDOFF.

Use shared task state for findings, evidence, decisions, results, dependencies, failures, and pending work.

## Execution layer
Mandatory boundary:
Agent → Action Proposal → permission/risk/budget check → execution adapter → API/browser → result → verification.

## Integrations
Google APIs first. Playwright only when API capability is insufficient.

## Verification
Important actions should be independently verified where practical.

## Human-in-the-loop
Pause and preserve state when ambiguity, low confidence, high risk, repeated failure, or excessive actions require human input.

## Memory
1. task memory
2. user memory
3. organization memory
4. persistent agent expertise

## V1 deployment
Keep it simple for a solo developer. No Kubernetes, Kafka, or large microservice fleet.
