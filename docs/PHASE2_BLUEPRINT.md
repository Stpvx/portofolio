# Phase 2 Blueprint: Interactive Architecture & Design Direction

Status: **Proposed for sign-off.** No application code until approved.
Supersedes the exploratory notes in `ARCHITECTURE.md` where they differ.

## 0. What changes from the v1 architecture notes
| Area | v1 | Phase 2 decision |
|---|---|---|
| Work detail | `work/[slug]` routes | Single page + full-screen Lightbox / case-study modal |
| DPR cap | 2 everywhere | 1.5 mobile, 2 desktop, adaptive downgrade |
| Nav | Simple hud nav | Floating HUD + full-screen index drawer |
| Sections | Hero, grid, about | Hero, Selected Work, Reel, Experience, Credentials, Stack, Contact |
| Pipeline | "curation pass" described | Concrete `scripts/build-media.mjs` + `curate.json` + generated manifest |
| Typography | Unspecified | Anton / Archivo / Instrument Serif (proposed) |

## 1. Mobile-first ergonomics & desktop expansion
- **Thumb-zone HUD:** bottom floating pill on mobile (48px rows, safe-area inset),
  top floating bar on desktop. Hides on scroll-down, returns on scroll-up or rest.
- **Touch parity:** every hover effect has a touch equivalent. Shader reacts to
  `pointermove` and `touchmove`; gallery cards open on tap; filters are a
  horizontally scrollable chip row; lightbox is swipeable.
- **Fluid type:** one `clamp()` scale, e.g. display `clamp(3.2rem, 14vw, 13rem)`,
  body `clamp(0.95rem, 1.1vw, 1.125rem)`.
- **WebGL adaptation:** `dpr = min(devicePixelRatio, isMobile ? 1.5 : 2)`;
  particle count scales with viewport area; pause on `visibilitychange` and when
  the canvas leaves the viewport (IntersectionObserver); downgrade once if avg
  fps < 45; `prefers-reduced-motion` renders a static frame and disables Lenis.
- **Budget:** < 250 KB gzip JS on first load (scene chunk deferred), LCP = hero
  text (server-rendered), no layout shift (all media aspect-ratio reserved).

## 2. Design direction
- **Palette:** ink `#0A0A0B`, warm paper `#F2EFE9`, muted `#8A857D`,
  single electric accent **Signal Orange `#FF4D00`**. Accent only on the active
  filter, the primary CTA, and the shader spectrum.
- **Typography:** Display **Anton**; body/UI **Archivo**; editorial accent
  **Instrument Serif italic**. Loaded with `next/font/google`, latin subset.
- **Texture:** film grain in the canvas and a CSS noise overlay at low opacity;
  no glass everywhere (HUD only), no glow except the accent.
- **Dark hero to crisp grid:** hero canvas is near-black with orange particles;
  work sections flip to warm paper with ink type; footer returns to ink.

## 3. Page choreography (100% English copy)
1. **Preloader:** masked name reveal + 0-100 counter, exit wipe into the hero.
   Skipped entirely under reduced motion.
2. **Floating HUD + index drawer:** wordmark, local time (Surabaya), menu.
   Drawer = full-screen Anton list: 01 Work, 02 Reel, 03 Experience,
   04 Credentials, 05 Contact.
3. **Kinetic hero:** full-screen Three.js flow-field/particle shader (`z-index: 0`)
   behind editorial type (`z-index: 10`): "Stephen Jonathan", subline
   "Creative Technologist shaping brands, images and interfaces.",
   location line "Surabaya, Indonesia · ISB at Universitas Ciputra".
   The two root photos: portrait as a masked, grain-treated sticker card in the
   hero's lower corner; banner as the OG image and About/Experience visual.
4. **Ticker:** Photography · Graphic Design · Motion · Web · Brand.
5. **Selected Work:** filter chips (All / Graphics / Photography / Retouching /
   Motion) over a Swiss grid; cards vary by aspect ratio from real image data;
   tap opens the lightbox with title, year, tools, one-line summary, prev/next.
6. **Reel / Playground:** horizontal reel of muted 8-12s loops with posters,
   play only when in view.
7. **Experience & Ventures:** editorial timeline of all 9 LinkedIn roles
   (Ntapzup, Ohanami DoP, Student Mentor, freelance, committees) + education.
8. **Credentials & Stack:** certificate wall (Sertifikat collection), honors
   (Applied Math Expo Best Winner, Dean's Cup Photography), and a two-column
   matrix: Engineering (Python, JS, PHP/Laravel, SQL, BigQuery, Looker Studio)
   vs Creative (Photoshop, Premiere Pro, After Effects, Illustrator, Figma,
   Penpot, Topaz AI, FlowFrames).
9. **Footer CTA:** "Let's make something." + email + LinkedIn. Social URLs are
   confirmed before shipping (only LinkedIn and email are known).

## 4. Asset curation & optimization
Tooling verified on this machine: ffmpeg 9.0, sharp 0.35.6, Pillow 13.

Target: **< 60 MB** in `public/`, originals untouched.

| Category | Source | Curated | Output |
|---|---|---|---|
| Hero | 2 root photos | 2 | WebP 2000/1600w q80 |
| Graphics | 61 | 20 | WebP 1600w q78 |
| Photography | 15 | 12 | WebP 2000w q75 |
| Retouching | 89 | 20 | WebP 2000w q75 |
| Motion | 31 | 8 | poster 1280w WebP + 720p h264 loop, muted, ~8s |
| Certificates | 25 | 9 thumbnails | WebP 1000w; all 25 listed as text rows |

Rules: `curate.json` holds the explicit allowlist (nothing auto-guessed at
build time); the script is idempotent (skip if output hash exists); every output
records width/height/blurDataURL into `src/data/media.generated.json`; videos
are cut with `-an`, `crf 26`, `preset slow`, `faststart`.

## 5. Exact file tree
```
portfolio/
├─ docs/          ARCHITECTURE.md  PHASE2_BLUEPRINT.md  ASSET_INVENTORY.md  LINKEDIN_PROFILE.md
├─ scripts/       build-media.mjs  curate.json  media-config.mjs
├─ public/
│  ├─ hero/       portrait.webp  banner.webp
│  ├─ work/       graphics/  photography/  editing/  motion/
│  ├─ certificates/
│  ├─ og/         home-1200x630.webp
│  └─ favicon.svg  apple-touch-icon.png
├─ src/
│  ├─ app/        layout.tsx  page.tsx  globals.css  not-found.tsx  sitemap.ts  robots.ts
│  ├─ components/
│  │  ├─ canvas/  HeroCanvas.tsx  hero-scene.ts  shaders/hero.vert.glsl  shaders/hero.frag.glsl
│  │  ├─ hud/     Preloader.tsx  Hud.tsx  IndexDrawer.tsx  Cursor.tsx
│  │  ├─ sections/ Hero.tsx  Ticker.tsx  SelectedWork.tsx  Reel.tsx  Experience.tsx
│  │  │           Credentials.tsx  Stack.tsx  FooterCta.tsx
│  │  └─ ui/      SplitText.tsx  MagneticButton.tsx  MediaFrame.tsx  FilterChips.tsx
│  │              Lightbox.tsx  Accordion.tsx
│  ├─ data/       asset-manifest.json  media.generated.json  works.ts  profile.ts  site.ts
│  ├─ lib/        smooth-scroll.tsx  gsap.ts  motion.ts  use-media-query.ts  utils.ts
│  └─ types/      work.ts
```

## 6. Phase 3 execution checklist
1. Install `three @types/three gsap lenis`; add `sharp` as an explicit devDependency.
2. Sign off the curated shortlist (`curate.json`), then run the pipeline and
   verify total `public/` size and every generated manifest entry.
3. Write `works.ts` / `profile.ts` / `site.ts` with hand-written English copy.
4. Build the design system in `globals.css` (tokens, type scale, grain).
5. Layout shell: fonts, metadata, OG image, HUD, drawer, preloader.
6. Hero + WebGL scene (deferred chunk, dpr policy, pause logic, reduced motion).
7. Work grid + filters + lightbox; Reel; Experience; Credentials; Stack; Footer.
8. Motion pass with GSAP ScrollTrigger + Lenis; verify no jank on a 390px viewport.
9. QA gate: `npm run build`, `tsc --noEmit`, `npm run lint`, keyboard-only pass,
   reduced-motion pass, 320/390/768/1440 widths, no console errors.
```
