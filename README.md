# 📅 Deadline Buddy

**College deadlines, explained in plain words — in English or Dari — so a buried date never costs you money.**

Built for [Cosmo Hacks 2026](https://cosmohacks.devpost.com/) (theme: *Tech for Student & Community Life*, College+ division) during the official build window, Dec 19, 2026 – Jan 18, 2027.

## Why

I'm a full-time community-college student and a bank teller. This term I almost lost textbook and transport money because a deadline was buried in a portal, written in language nobody explained to me. Financial-aid letters, refund choices, registration dates, scholarship deadlines — miss one date and real money disappears, even if you qualified for it.

Deadline Buddy is the tool I needed: every deadline in plain English (or Dari), what it actually is, what happens if you miss it, and a short checklist for before the day.

## What it does

- **Add a deadline** — name, last day, kind (money/financial aid, registration, scholarship, class work, other), optional notes.
- **Days-left warnings** — overdue (red), due today, due this week (amber), sorted soonest-first, done items sink to the bottom.
- **Plain-language guide per kind** — tap *"What this is"* on any deadline for: what it is, what happens if you miss it, and a before-the-day checklist (e.g. "a waitlist seat must be claimed within 24 hours").
- **Starter pack** — six common college deadlines (refund preference, registration closing, scholarship, aid requirements, expiring textbook/transport credit, waitlist check) you can copy to your list and edit to your college's real dates.
- **English / Dari toggle** — full UI + guides in both languages, with right-to-left layout for Dari. Language choice is remembered.
- **No account, no server** — your list lives in your browser's `localStorage`. Works on a phone.

## Run it

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests (Vitest)
npm run build    # type-check + production build to dist/
```

Deploy: any static host. On Render — build command `npm install && npm run build`, publish directory `dist`.

## How it's built

- **React 19 + TypeScript + Vite + Tailwind CSS 4.** No backend, no database, no API keys.
- `src/lib/deadlines.ts` — date math (calendar days, no time-zone drift), urgency, sorting, validation, and crash-proof `localStorage` parsing.
- `src/lib/i18n.ts` — every string and per-kind guide in English and Dari.
- `src/lib/starterPack.ts` — starter deadlines with example dates relative to today, so the demo is never stale.
- `src/App.tsx` — the whole UI: add/edit form, filters, deadline cards, starter pack.
- `src/lib/deadlines.test.ts` — 10 unit tests: date parsing/overflow rejection, days-left, urgency, sorting, storage round-trip + corrupt-data recovery, summary counts, i18n completeness, starter-pack validity.

## Honest limits

- Data is per-browser: clearing site data or switching phones loses the list. (Next step: optional export/import or sync.)
- No push reminders yet — the warnings show when you open the app.
- Starter-pack dates are examples; always confirm your college's real dates.
- Dari translations are mine, written plainly; corrections welcome.

## AI disclosure

Built with AI coding assistance (Muse) during the hackathon window, per Cosmo Hacks rules. The idea, the deadline list, and the plain-language explanations come from my own experience as a student; I reviewed and can explain the code.

## License

MIT
