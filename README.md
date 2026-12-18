# Portfolio

Next.js 16 · React 19 · TypeScript (strict) · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText) · motion · Lenis. Fully static.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
npm run lint
```

## Put your details in (only two files)
- `lib/site.ts`: name, course, year, intro, email, socials, about text, education.
- `lib/projects.ts`: your projects. Each entry becomes a tile on the homepage, a row on /work and its own case-study page at `/work/<slug>`. Add or remove entries freely. `colors` tints the generated cover art. Placeholder projects carry `sample: true`, which shows a "Sample" tag: delete that line once a project is real.

## Field journal
- `lib/journals.ts`: one entry per company visit. Add each new journal to the end of the list; it becomes a card on `/journal` that opens as a book (cover, photo, "What we learned", "In my words", visit details). Fill `learned`, `entry`, `tags` and `details` for each. Photos go in `public/journal/`.

## Folder structure
```
app/            Pages: / , /work , /work/[slug] , /about , /contact , 404
  globals.css   Colour palette (light + dark CSS variables), motion-safe rules
  fonts/        Self-hosted Bricolage Grotesque + JetBrains Mono
components/     Hero (headline reveal), ProjectFeature (big tiles), ProjectRow (work index),
                ParallaxCover (scroll depth), CoverArt (generated art), Reveal (scroll stagger),
                Header, Footer, ButtonLink + UnderlineLink (motion), SmoothScroll (Lenis), CopyEmail
lib/            site.ts, projects.ts, animations.ts (GSAP setup and helpers)
```

## Notes
- Real photos/screenshots: replace `CoverArt` output with `next/image` (files in `public/`), and the avatar in `components/AvatarPlaceholder.tsx`.
- Change the accent colour at the top of `app/globals.css` (`--accent`, light and dark).
- Reduced motion: GSAP animations sit inside `gsap.matchMedia()`, so with "reduce motion" on nothing animates, Lenis is off, and all content shows immediately.
- Light and dark mode follow the visitor's operating system.

## Journal days
- `lib/journals.ts` has a `days` list (Day 1 to 3) and the journals under each day. All seven journeys are written. Each entry needs `dayNumber`, `summary`, `learned`, `entry`, `tags`, `details` and a `photo` (put images in `public/journal/`; `photo.position` sets the crop on the 4:3 card, e.g. `"50% 0%"`). For a non-work stop, `learnedTitle` and `tagsTitle` rename the headings. For a visit that is not written yet, use `comingSoon({...})`: it shows a dashed "coming soon" card that does not open.
