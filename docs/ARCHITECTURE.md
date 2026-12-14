# Portfolio Architecture

Reconciled with `docs/PHASE2_BLUEPRINT.md` (Phase 2). The blueprint is the
authoritative spec; this file keeps the durable technical facts.

## 1. Data layer (already scaffolded)
- `src/data/asset-manifest.json` - machine-generated inventory of every file in
  `Desktop/ASET` (223 files, 10.24 GB, 6 folders) with dimensions, aspect ratio,
  orientation and size per asset.
- `docs/ASSET_INVENTORY.md` - the same inventory as a human-readable table.

## 2. Asset pipeline (never copy the originals into `public/`)
1. Keep `Desktop/ASET` as the immutable source of truth (read-only).
2. `scripts/curate.json` is the explicit allowlist of curated pieces per folder.
3. `scripts/build-media.mjs` (sharp + ffmpeg, both verified installed) writes:
   - Photography / retouching: WebP, 2000px long edge, q75
   - Graphic design: WebP 1600px q78; transparent mockups stay PNG
   - Motion: WebP poster (1280px) + 720p h264 loop, muted, `faststart`, crf 26
   - Certificates: WebP thumbnails 1000px
   - Hero: the 2 root photos at 2000/1600px
   - LQIP blur placeholders embedded in the generated manifest
4. Target: `public/` under 60 MB. The script is idempotent.

## 4. Content model for a work item
```ts
type Work = {
  slug: string; title: string; year: number;
  category: "graphics" | "photography" | "editing" | "motion" | "branding";
  tools: string[];                 // Photoshop, After Effects, Mine-imator...
  cover: string; gallery: string[]; video?: string;
  summary: string;                 // one sharp English sentence
  aspect: number;                  // from the real source dimensions
};
```

## 5. Stack notes
- Next.js 16 (App Router) + TypeScript + Tailwind v4 (installed, build passes).
- Vanilla `three` + `@types/three` + `gsap` (ScrollTrigger) + `lenis`. No React
  Three Fiber wrappers.
- All WebGL / GSAP / Lenis logic inside `'use client'` modules loaded with
  `next/dynamic(..., { ssr: false })`.
- `next/image` everywhere with explicit sizes; `devicePixelRatio` capped at 1.5
  on mobile and 2 on desktop, with adaptive downgrade.
- Mobile-first: min 44px touch targets, touch equivalents for every hover
  effect, `clamp()` typography, `prefers-reduced-motion` fallback.

## 6. Subfolder -> section mapping
| ASET folder | Portfolio section | Notes |
|---|---|---|
| Graphics Design & Photoshop Projects | Selected Work: Graphics | logos, posters, merch mockups (61) |
| Photograph | Selected Work: Photography | straight-out-of-camera sets (15) |
| Photograph + Edited Projects | Selected Work: Retouching | edited series (89) |
| Video Design Projects | Reel | poster + loop for 8 curated clips (31) |
| Sertifikat-Sertifikat | Credentials | 9 thumbnails + all 25 listed (25) |
| (root) 2 photos | Hero portrait, About banner, OG image | `foto depan sekolah.JPG`, `Landscape banner with myself.jpeg` |
