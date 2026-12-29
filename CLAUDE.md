# MIR KIYANA: Home Page

Responsive home page for the MIR KIYANA international development institute. It is the shared entry point to all of the institute's directions.

Status: second design version built and tested, awaiting owner review. Nothing is committed, pushed or deployed.

## Working rules

### Communication
- Always talk to the owner in Russian, whatever language the prompt is in.
- Explain technical decisions, architecture and implementation in clear Russian.

### Code
- English for source code, identifiers, comments, commit messages and technical documentation.
- Interface text is English by default, unless explicitly instructed otherwise. The home page specification explicitly requires Russian (`lang="ru"`), so this page is in Russian.
- Modern best practices, clean and scalable structure, no unnecessary complexity or dependencies.
- Production-ready code only: no educational comments, tutorial-style explanations or AI-related references in the project.

### Workflow
- Analyse requirements before changing anything; explain key decisions and risks.
- Work autonomously when requirements are clear.
- Test and fix before calling a task complete.
- After each major task, summarise in Russian: what was done, how it works, how to verify it.
- Never commit, push or deploy without explicit permission.
- Keep this file up to date.

## Sources
- Content: Figma file `MxgYe4127noEiy8uLrk1jf`, frame `939:1175`. Take texts and meaning only, not layout or styles. Skip hidden layers.
- Visual language: https://school.mirkiyana.com/ru/extravidenie/ (logo source) and https://school.mirkiyana.com/ru/ (ISKAVI). Do not copy their structure, offers or timers.

## Owner decisions
- Positioning: a learning platform. Avoid hints of esotericism, numerology or psychic abilities in copy, imagery, icons and decoration.
- Stack: Astro (static output), TypeScript, plain CSS with custom properties. Approved by the owner.
- Photos from Figma and both live pages must be used.
- Hero background: owner's video `MIR_KIYANA_hero_v2.mp4` (1920x1080, 24 fps, 28 s, no audio, 4 MB, loops cleanly, dark left side for text). Play it from start to end, do not re-edit the sequence.
- Copy edits for the new positioning need owner approval. Never edit testimonials or hide what a programme actually teaches.

## Implementation decisions
- Second design version. The owner gave full freedom over design, structure and copy.
- Concept: the page starts from the visitor's reason, and a programme is the answer. The reason chooser in `Directions.astro` is the signature element. Keep everything around it quiet.
- Section order: hero, reason chooser, ways of learning, schedule, principles and team, reviews, community, FAQ, contact form, footer.
- Palette: white, brand blue as the one large colour field, warm grey surfaces. No uppercase labels, no identical card grids, no decorative icons.
- All copy lives in `src/data/` and section components. Esoteric wording is softened; programme names and quotes are unchanged. The Reiki testimonial is left out.
- `src/scripts/event-status.ts` decides event status at build time and again in the browser. The hero card shows the next upcoming start and hides itself when there is none.
- The ExtraVidenie `endDate` is an estimate derived from "2.5 months".
- `hero-mobile.mp4` is a square crop of the owner's video at full length. Video does not load when reduced motion is requested.
- The Pustovalov quote and portrait come from the live ISKAVI page, because no video file is available.
- `team.png` is a transparent cut-out made from the Figma photo. Below 900 px individual portraits are added.
- Photos were captured from Figma and the live pages at reduced size. Replace them with originals when available.
- `npm audit` reports issues in `svgo` dependencies of Astro. They run only at build time; do not apply `npm audit fix --force`, it downgrades Astro.
- Check `npm run dev` as well as `npm run build` before handover. File transfer once injected a `<metadata>` block into `Logo.astro` and broke compilation; edit files containing inline SVG in place on the device.

## Specification constraints
- Primary action: "Выбрать направление". Secondary: schedule. Fallback: ask a question.
- Out of scope: registration, account area, payments, inner pages.
- Logo: original inline SVG, `viewBox="0 0 114.631 26.5586"`, fills `#292929` and `#215ED7`, stored locally.
- Font: Onest Variable with Cyrillic. Colours: `#FFFFFF`, `#F5F3F1`, `#292929`, `#515151`, `#215ED7`, `#181A20`.
- Directions, events, links and team live in editable data, not in markup.
- Upcoming events are shown separately from running ones. A running event does not open enrolment.
- No invented facts, dates, prices, results, scarcity or medical claims. Do not rewrite testimonials.
- No fake buttons, fake form success or empty FAQ panels. No Figma URLs in the build.
- Without a form API: prefilled `mailto:` plus copy-address action. Never send real requests while testing.
- Use the spelling "Школа ЭкстраВидения".
- Never overwrite the existing `/ru/` page or create a link loop with it.
- Check widths 375, 768, 1280 and 1440 px, keyboard access and `prefers-reduced-motion`.

## Unresolved data
- Phone: Figma has +421 915 921 912, both live pages have +421 915 521 512. Show only iska@mirkiyana.com until confirmed.
- Founding year: Figma says 2010, the ISKAVI page says 2012.
- Founders' experience: 35+ years in Figma, 30+ on the ISKAVI page; the ExtraVidenie page gives 25+ for Alexander.
- Method name: "IskAvi" in Figma, "ISKAVI" on the live page.
- Missing: Trustpilot profile URL, community URL, video files, form handler, a page matching "Политика возврата средств".
