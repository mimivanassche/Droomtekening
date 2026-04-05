# DroomTekening

DroomTekening is a polished bedtime story demo webapp built with Next.js App Router, TypeScript, Tailwind CSS, Zod, Framer Motion, and the OpenAI Node SDK.

A child draws up to 3 characters. A parent picks a closed bedtime theme. The app creates a calm 3- or 5-scene animated storybook with soft backgrounds, scene-by-scene narration, and the child's own drawings as sprite overlays.

## Features

- Responsive, iPad-friendly creation flow
- Closed theme picker only
- Parent gate before generation
- Touch-friendly transparent drawing canvas
- Up to 3 drawn characters with optional names and roles
- Mock/demo mode that works fully without an API key
- OpenAI mode for story planning, background generation, and scene narration audio
- Graceful fallback logic with safe local story generation
- Calm animated player with subtitles, ambient audio toggle, and autoplay scene progression
- Local browser persistence for the latest draft, last settings, current story, and recent 3 stories

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Modes

### Mock mode

Mock mode turns on automatically when either of these is true:

- `OPENAI_API_KEY` is missing
- `NEXT_PUBLIC_DEMO_MODE=true`

In mock mode the app uses:

- local fallback story planning
- local dreamy SVG theme backgrounds
- browser speech synthesis or silent timing fallback

### OpenAI mode

To use live AI generation, set:

```bash
NEXT_PUBLIC_DEMO_MODE=false
OPENAI_API_KEY=your_key_here
```

Optional model overrides:

```bash
OPENAI_STORY_MODEL=gpt-5-mini
OPENAI_IMAGE_MODEL=gpt-image-1
OPENAI_TTS_MODEL=gpt-4o-mini-tts
OPENAI_TTS_VOICE=sage
OPENAI_MODERATION_MODEL=omni-moderation-latest
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm run lint
```

## Routes

- `/` landing page
- `/create` story creation flow
- `/play` story player
- `/api/generate-story`
- `/api/generate-background`
- `/api/generate-audio`
- `/api/health`

## Notes

- v0 intentionally has no auth, no database, no payments, and no chat UI.
- Every generated story is constrained to a calm bedtime arc and always ends in rest, sleep, or dreaming.
- Recent stories are persisted locally in the browser and capped at 3.
