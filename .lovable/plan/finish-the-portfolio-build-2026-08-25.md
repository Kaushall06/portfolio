# Finish the portfolio build

The design system (`src/styles.css`), content data (`src/data/portfolio.ts`), shared pieces (Reveal, SectionHeading, Nav, Flow) and the Hero are done. Everything below is what's left.

## Sections to build (`src/sections/`)

1. **About** — intro statement, 4 role cards (Developer / Designer / Builder / Problem Solver), interest tags.
2. **Skills** — tabbed categories (Frontend, Programming, Backend & Database, Tools, Design); each skill chip opens a detail popover with description + the projects that prove it.
3. **Certifications** — card grid with issuer, date, skill tags; placeholder entries render as clearly-marked "to be added" slots, never faked.
4. **Achievements** — timeline/card list with category badges, same placeholder handling.
5. **Proof of Work** — table/bar view mapping each technology to project, certification and repo counts.
6. **Projects** — category filter bar plus detail cards per project: problem, solution, features, tech, impact and a flow diagram using the existing `Flow` component.
7. **Hackathons** — event cards with problem, solution, role, tech, team, link to the related project, plus the Problem → Research → Idea → Prototype → Build → Pitch process strip.
8. **UI/UX** — the 7-step design process strip and the capability cards.
9. **Journey** — 5-phase vertical timeline (Starting → Growing).
10. **GitHub** — profile link, language list, repo cards (placeholders marked).
11. **Resume** — download CTA plus a short summary block.
12. **Contact** — validated form (name / email / message, client-side validation + sonner toast), email and social links.
13. **Footer** + the keyboard easter egg.

## Wiring

- Rewrite `src/routes/index.tsx` to render Nav + all sections in order, replacing the blank-page placeholder.
- Add route `head()` metadata: title, description, og:title, og:description, og:type, twitter:card, canonical to `https://build-with-kaushal.lovable.app/`.
- Add Space Grotesk / Manrope / JetBrains Mono `<link>` tags in `src/routes/__root.tsx` head, and replace the "Lovable App" defaults there with the portfolio's site-level values plus Person JSON-LD.
- Mount `<Toaster />` (sonner) once in `__root.tsx` for the contact form.

## Technical notes

- Everything stays single-page with hash anchors, matching the existing `navLinks` and the requested scroll experience; no backend — the contact form validates and confirms client-side only.
- All content continues to come from `src/data/portfolio.ts`, so certificates, achievements and hackathons can be filled in later by editing one file.
- Colors, shadows and motion use the existing semantic tokens; scroll reveals use the existing `use-reveal` hook and `Reveal` wrapper; all motion respects reduced-motion.
