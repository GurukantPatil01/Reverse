# REVERSE — AI INSTRUCTIONS

## Vision
REVERSE is an autonomous collaborative AI system. The user gives a goal; REVERSE understands it, structures it, plans an approach, selects/spawns agents, coordinates them across apps, executes actions, verifies results, asks the human when necessary, and learns from failures and human corrections.

## First killer workflow
"Read my Gmail, find today's invoices, enter the relevant information into Google Sheets, create a summary, and send it to my manager's email."

## V1 ecosystem
Google Workspace first:
- Gmail
- Drive
- Sheets
- Docs
- Calendar

## Product principles
- User specifies WHAT; REVERSE determines HOW.
- Agent count is dynamic and task-dependent.
- Agents can communicate and spawn sub-agents.
- Communication is structured and backed by shared task state.
- Human collaboration is first-class.
- Verification is first-class.
- Persistent agents may accumulate expertise.
- V1 learning is experience/human-correction based, not traditional RL training.

## Execution
Agent → action proposal → permission/risk/budget check → execution layer → API/browser → result → verification.

Prefer official APIs. Use browser/DOM automation only when an API is insufficient.

## V1 priority
Prove one reliable end-to-end Google workflow before expanding broadly.
