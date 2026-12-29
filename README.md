# Zazor

Six short lessons about the second between what happens and what you do. Static bilingual site built with Astro.

## Requirements

Node.js 22.23.4 or newer.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at http://localhost:4321 |
| `npm run check` | Type-check Astro and TypeScript files |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |

## Routes

- `/` and `/ru/`: home page in English and Russian
- `/lessons/<id>/` and `/ru/lessons/<id>/`: lesson player

## Structure

- `src/content/en.ts`, `src/content/ru.ts`: all copy, including lesson steps
- `src/content/lessons.ts`: lesson order, colours, duration and sources
- `src/components/`: page sections and the lesson player, with scoped styles
- `src/scripts/lesson.ts`: lesson navigation, timers and plan copying
- `src/styles/global.css`: palette, typography and shared styles

## Adding a lesson

1. Add its id to `LessonId` in `src/content/types.ts`.
2. Add an entry to `src/content/lessons.ts`.
3. Add the copy to `en.ts` and `ru.ts`. Type checking reports anything missing.

## Licences

Sofia Sans and Sofia Sans Extra Condensed are distributed under the SIL Open Font License 1.1. All graphics are drawn in CSS.
