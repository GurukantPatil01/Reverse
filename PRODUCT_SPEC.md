# REVERSE — PRODUCT SPECIFICATION

## Vision
REVERSE lets a human describe a goal in natural language or voice and then autonomously or collaboratively accomplishes it.

## Core flow
User goal
→ interpretation
→ structured task
→ planning
→ dependency graph
→ dynamic agents
→ execution
→ verification
→ result
→ experience/memory

## Human collaboration
REVERSE should:
- ask clarifying questions
- show its proposed approach when useful
- ask for help when it cannot reach a reliable conclusion
- accept corrections
- resume from saved state
- report failures clearly

## Killer workflow
Read today's Gmail invoices → extract relevant information → write to Google Sheets → verify → create summary → send manager email → verify → report result.

The agent graph must be determined by task requirements rather than a fixed number of agents.

## V1 scope
Prioritize:
- task input and state
- Google authentication
- Gmail
- invoice/PDF/OCR extraction
- Sheets
- verification
- human intervention
- execution trace
- basic persistent experience

Defer:
- broad app coverage
- unrestricted browser control
- traditional RL training
- large distributed infrastructure
- complex enterprise deployment
- unsafe autonomous destructive actions

## UI
Core screens/components:
- task input
- task status
- proposed approach
- agent activity
- dependency graph
- human intervention
- result
- failure/recovery
- later: memory/expertise

Do not expose private chain-of-thought. Show concise actions, decisions, evidence, status, and questions.
