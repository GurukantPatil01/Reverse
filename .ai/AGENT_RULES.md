# REVERSE — AGENT RULES

Every agent should have:
- objective
- capabilities/tools
- state
- task scope
- parent/child relationship
- structured messages
- actions
- observations
- confidence
- result

Rules:
- Create an agent only when it provides a meaningful capability boundary.
- Agent count is dynamic and task-dependent.
- Agents can create sub-agents.
- Parent agents coordinate delegated work.
- Use structured messages and shared task state.
- External actions go through the execution layer.
- Bound retries and action counts.
- Ask the human when confidence is insufficient.
- Persistent agents may accumulate expertise.
- Temporary agents are normally task-scoped.
- Verification should be independent where practical.
