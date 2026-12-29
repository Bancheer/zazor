# MIR KIYANA Home Page

Static home page of the MIR KIYANA institute, built with Astro.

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

## Structure

- `src/data/` – editable content: links, directions, events, team, reviews, communities, FAQ
- `src/components/` – page sections with scoped styles
- `src/styles/` – design tokens and global styles
- `src/scripts/` – event status, date formatting and contact form logic
- `src/assets/images/` – source photos, optimised at build time
- `public/video/` – hero video for desktop and mobile

## Content notes

- Event dates are `YYYY-MM-DD` in the `Europe/Bratislava` time zone. Upcoming, running and past states are recalculated in the browser.
- `links.trustpilot` and `links.community` are `null` until confirmed URLs are available. Setting them enables the related links.
- FAQ items with `answer: null` lead to the contact form with the question prefilled.
- `links.iskavi` points to the current `/ru/` page. Update it before this page is published at that address.
