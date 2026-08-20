# REVERSE — DEVELOPMENT RULES

Before work:
- run git status
- inspect relevant code
- read relevant documentation
- define the exact scope

During work:
- keep changes focused
- reuse existing code where appropriate
- avoid unrelated refactors
- avoid unnecessary dependencies
- maintain types and schemas
- add tests

After work:
- run relevant tests
- run type/lint checks where configured
- start the app when relevant
- verify real behavior
- report exactly what was verified
- commit completed milestones

When something fails:
1. reproduce
2. inspect logs
3. identify root cause
4. explain it
5. make the smallest fix
6. retest
7. verify

Architectural changes require explanation and approval, then DECISIONS.md must be updated.
