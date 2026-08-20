# REVERSE — SECURITY RULES

- Never hardcode API keys, OAuth secrets, passwords, tokens, or private keys.
- Never commit .env or credential files.
- Maintain .env.example.
- Use minimum OAuth scopes.
- Prefer a dedicated Google test account.
- Treat write, send, and delete operations as consequential.
- Apply permission/risk checks before external side effects.
- Do not log secrets or tokens.
- Do not expose model chain-of-thought.
- Store only data needed for execution, verification, debugging, and useful experience.
- Browser automation must be bounded and observable.
- Retries must be bounded.
