# 🎂 Birthday Journey

A small, mobile-first interactive birthday web app — a guided journey of six
screens: a welcome, a short quiz, a swipeable memories gallery, a blow-the-candles
mini-game, a personal message, and a secret gift with confetti.

Built with React 19, TypeScript, Vite and Tailwind CSS, following a lightweight
[Feature-Sliced Design](https://feature-sliced.design/) structure.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build tool | Vite 6 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 (via `@tailwindcss/vite`) |
| Animation | Framer Motion |
| State | Zustand (persisted to `localStorage`) |
| Forms / validation | React Hook Form + Zod |
| Effects | canvas-confetti, Howler.js |
| Gallery | Swiper |
| Unit/Component tests | Vitest + React Testing Library |
| E2E tests | Playwright |

## Getting started

```bash
npm install
npm run dev        # start the dev server
```

Then open the printed local URL on a phone-sized viewport (the layout is
designed mobile-first, centered at `max-w-md`).

### Scripts

```bash
npm run dev        # dev server
npm run build      # typecheck + production build
npm run preview    # preview the production build
npm run lint       # eslint
npm run typecheck  # tsc, no emit
npm run test       # unit/component tests (Vitest)
npm run test:e2e   # end-to-end tests (Playwright)
```

> Playwright browsers need a one-time install: `npx playwright install`.

## The journey (routes)

```
/          Welcome      → /quiz
/quiz      Short quiz   → /memories
/memories  Stories      → /game
/game      Candles      → /wish
/wish      Message      → /gift
/gift      Secret gift  (finale)
```

Progress and preferences are persisted in `localStorage` (`birthday-journey`
key), so refreshing keeps the user where they were.

## Project structure (Feature-Sliced Design)

```
src/
├── app/            App shell: providers, router, layout
├── pages/          One folder per route screen
├── features/       Interactive units (quiz, slider, candles, gift box, music)
├── entities/       Domain data + types (memory, question, gift)
├── shared/         Reusable UI, hooks, lib, config, styles, assets
└── store/          Zustand store (progress + preferences)
```

Import direction flows downward only: `app → pages → features → entities → shared`.

## Personalization

All private content lives **in the project**, never in the URL:

- **Recipient details & wish text** — `src/shared/config/celebration.ts`
- **Quiz questions** — `src/entities/question/model/questions.ts`
- **Memories** — `src/entities/memory/model/memories.ts`
- **Gift / love coupons** — `src/entities/gift/model/gift.ts`

The display name can optionally be overridden with a query param, e.g.
`/?to=Anna` (trimmed and length-capped). Only the name comes from the URL —
keep photos and personal text in the project.

### Adding photos

Drop WebP/AVIF files into `src/shared/assets/memories/` and reference them in
`memories.ts` (see the README there). Until then, each card shows a themed
gradient + emoji placeholder.

### Adding background music

Music never autoplays. Put a track in `public/audio/` and set `MUSIC_SRC` in
`src/features/background-music/config.ts`; it then plays only after the user
taps the speaker toggle.

### Optional: a QR code

To share the app, generate a QR code pointing at the deployed URL (e.g. with
any QR generator or `npx qrcode "https://your-url"`). No personal data is
embedded in the link.

## Accessibility & UX notes

- Mobile-first layout using `min-h-dvh` and iOS safe-area insets.
- Primary buttons are at least 48px tall; important content is kept off the edges.
- Swipe support in the memories gallery (plus keyboard arrows).
- An in-app **reduce animations** toggle (plus respect for the OS
  `prefers-reduced-motion` setting) disables motion and confetti.
- A **sound** toggle that is off by default.

## Testing

- Unit/component tests live next to their code as `*.test.ts(x)` and run under
  Vitest + Testing Library (jsdom).
- A full-journey end-to-end test is in `e2e/journey.spec.ts` (Playwright,
  mobile devices).
