# AGENTS.md

## Product rules

- Keep the product closed-theme and bedtime safe.
- Mock mode must always work without an API key.
- Do not add auth, payments, chat UI, a database, or a social feed in v0.
- Store only the most recent 3 stories locally.
- Every story must end in rest, sleep, or dreaming.

## Engineering guardrails

- Prefer simple, robust solutions.
- Keep all OpenAI calls server-side.
- Validate generated payloads with Zod.
- Use friendly fallbacks instead of hard failures whenever possible.
- Do not add video rendering, ffmpeg, websockets, or game-engine complexity.
