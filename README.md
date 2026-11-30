# Poll Ninja (svelte-polls-project)

A small polling app made with Svelte 3. **I built it in December 2022 while following The Net Ninja's Svelte tutorial series** (the "Poll Ninja" project at the end of the course) to learn Svelte. It is a learning exercise.

## Features

- Create a poll with a question and two answers. The form is validated: the question needs at least 5 characters and both answers are required.
- Vote by clicking an answer. The vote count and percentage bars update with a tweened animation (`svelte/motion`).
- Delete polls. The list animates with `fade`, `scale` and `flip`.
- Tabs switch between "Current Polls" and "Add New Poll".
- State lives in a Svelte writable store (`src/stores/PollStore.js`). It is in-memory only, so polls reset on reload.

## Concepts practised

Components and props, slots, custom events (`createEventDispatcher`), reactive statements (`$:`), stores, transitions and animations, and reusable UI components (`Button`, `Card`, `Tabs`).

## Stack

Svelte 3 · Rollup 2 (from the official `sveltejs/template`)

## Run it

```bash
npm install
npm run dev     # dev server with live reload at http://localhost:8080
npm run build   # production bundle in public/build
npm start       # serve the built app
```

Checked in November 2026 with Node 24: `npm install` and `npm run build` succeed. The compiler only reports accessibility warnings (click handlers on non-button elements).
