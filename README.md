# Poll Ninja (svelte-polls-project)

A small polling app, originally made with Svelte 3 and now upgraded to Svelte 5. **I built it in December 2022 while following The Net Ninja's Svelte tutorial series** (the "Poll Ninja" project at the end of the course) to learn Svelte. It is a learning exercise.

## Features

- Create a poll with a question and two answers. The form is validated: the question needs at least 5 characters and both answers are required.
- Vote by clicking an answer. The vote count and percentage bars update with a tweened animation (`Tween` from `svelte/motion`).
- Delete polls. The list animates with `fade`, `scale` and `flip`.
- Tabs switch between "Current Polls" and "Add New Poll".
- State lives in a Svelte writable store (`src/stores/PollStore.js`). It is in-memory only, so polls reset on reload.

## Concepts practised

Components and props, slots, custom events (`createEventDispatcher`), reactive statements (`$:`), stores, transitions and animations, and reusable UI components (`Button`, `Card`, `Tabs`).

The code has since been migrated to Svelte 5 syntax: runes (`$state`, `$props`, `$derived`, `$effect`), event attributes (`onclick`, `onsubmit`), snippets (`{@render children()}`) instead of slots, and callback props instead of `createEventDispatcher`.

## Stack

Svelte 5 · Vite 8 (`@sveltejs/vite-plugin-svelte`). Originally Svelte 3 · Rollup 2 from the official `sveltejs/template`.

## Run it

```bash
npm install
npm run dev     # Vite dev server with hot reload at http://localhost:5173
npm run build   # production bundle in dist/
npm run preview # serve the built app
npm run check   # svelte-check
```

Upgraded in December 2026 to Svelte 5 + Vite 8 with Node 24: `npm install`, `npm run build` and `npm run check` succeed with no errors or warnings, and `npm audit` reports 0 vulnerabilities.
