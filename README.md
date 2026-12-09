# Poll Ninja (svelte-polls-project)

A small polling app: create two-answer polls, vote by clicking an answer and watch the result bars animate.

**Live demo:** https://polls.demo.younesbessa.com

![Screenshot](docs/screenshots/main.png)

> Personal learning project (December 2022), built while following The Net Ninja's Svelte tutorial series ("Poll Ninja"), since upgraded to Svelte 5.

## Features

- Create a poll with a question and two answers, with inline validation (question of 5+ characters, both answers required).
- Vote by clicking an answer; percentages and vote counts update with an animated bar.
- Delete polls (animated list); an empty state invites you to create the first one.
- Polls are saved in the browser (localStorage), so they survive a reload; "Reset sample polls" brings back the demo data.
- Responsive layout (one column on phones) and keyboard-accessible tabs and answers.

| Create a poll | Mobile |
| --- | --- |
| ![Create a poll](docs/screenshots/create-poll.png) | ![Mobile](docs/screenshots/mobile.png) |

## Tech stack

**Svelte 5 · Vite 8 · Vitest** (originally Svelte 3 + Rollup from the official template)

## Run it locally

```bash
npm install
npm run dev     # http://localhost:5173
```

`npm test` runs the unit tests, `npm run check` runs svelte-check, `npm run build` writes the static site to `dist/` (ready for any static host such as Cloudflare Pages: build command `npm run build`, output folder `dist`).

## How it works

- `src/lib/polls.js` holds the pure logic (validation, voting, percentages, loading/saving), covered by `src/lib/polls.test.js`.
- `src/stores/PollStore.js` is a Svelte writable store initialised from localStorage and saved back on every change.
- Components read the store and call `addPoll`, `votePoll` and `deletePoll`; the bars use `Tween` from `svelte/motion` and the list uses `fade`, `scale` and `flip`.
- Concepts practised: components and props, snippets, callback props, runes (`$state`, `$props`, `$derived`, `$effect`), stores, transitions and animations.

<details><summary>Project structure</summary>

```
index.html
public/                  # global.css, favicon, logo
src/
  App.svelte             # header, tabs, list / form, footer
  components/            # Header, Footer, PollList, PollDetails, CreatePollForm
  shared/                # Button, Card, Tabs
  stores/PollStore.js    # persisted store + actions
  lib/polls.js           # pure poll logic (+ polls.test.js)
```

</details>

## Notes

- Polls live in each visitor's browser only: there is no server, so votes are not shared between people.

## Team & credits

Built by Younes Bessa following [The Net Ninja's Svelte tutorial](https://www.youtube.com/@NetNinja) (Poll Ninja project and logo).
