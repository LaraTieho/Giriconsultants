# Giri Group — Brand & Design System Guide

Extracted from `Logo presentation.pdf` and `GIRI GROUP FINAL.ai` (both in the working
folder). Use this as the single source of truth for colour, type, and logo usage — do
not substitute similar-looking brand colours or fonts.

## Logo

The mark is a geometric "GC" (Giri Consultants) monogram built from two negative-space
triangles forming a downward chevron, sitting above the wordmark "GIRI GROUP" and the
tagline "Our Duty And Obligation To You". True vector versions (traced from the
original .ai file, infinitely scalable, no quality loss) are provided in `logo/`:

| File | Use case |
|---|---|
| `giri-group-logo-full-gradient.svg` | Primary lock-up, light backgrounds, hero sections |
| `giri-group-logo-full-green.svg` | Flat single-tone green, use where gradients aren't wanted (print, small sizes) |
| `giri-group-logo-full-black.svg` | Dark/mono version for light backgrounds needing high contrast, legal/footer contexts |
| `giri-group-icon-green.svg` | Icon-only mark — favicon, app icon, loading spinner, watermark |
| `giri-group-icon-black.svg` | Icon-only mark, mono |

300dpi PNG renders of each are included alongside the SVGs for anywhere a raster is
required (social previews, Open Graph images, etc.) — but the SVGs should be the
default in the actual site build.

**Clear space:** keep clear space around the mark equal to the height of the icon's
triangle arm. **Never** stretch, recolour outside the approved palette, rotate, or add
drop shadows/outlines to the mark.

## Colour palette

| Role | Hex | Notes |
|---|---|---|
| Primary — Brand Green (light) | `#90C13E` | Accents, hover states, highlight bars, icon fills |
| Primary — Brand Green (mid) | `#659A41` | Primary buttons, links, headline accents — this is the workhorse green |
| Secondary — Charcoal | `#58595B` | Body text on light backgrounds, dark section backgrounds, footer |
| Neutral — White | `#FFFFFF` | Base background |
| Neutral — Off-white | `#F4F4F4` | Section alternation background (matches "Our Team" card background in company profile) |

The logo lock-up itself uses a subtle gradient between `#90C13E` and `#659A41` — reuse
this exact two-stop gradient (not a generic green gradient) for any hero backgrounds,
buttons, or accent bars that should visually match the logo.

Do not introduce additional accent colours (no blues, oranges, etc.) without sign-off —
the existing brand is deliberately a two-tone green + charcoal + white system.

## Typography

**Brand font:** Tw Cen MT Bold (file: `fonts/TwCenMT-Bold.ttf`), used for headlines,
subheadlines, and body text alike in the source brand sheet — Giri Group's own guide
uses one weight/family across all three type roles, differentiated by size only:

- Headlines: large, bold, tight tracking
- Subheadlines: medium, bold
- Body text: smaller, bold

**Practical web adjustment (flag this to the client, don't silently override it):** Tw
Cen MT Bold for body text at paragraph sizes will read as heavy/shouty on screen at
length. Recommend using Tw Cen MT (self-hosted via `@font-face` from the provided
`.ttf`) for headings/nav/buttons only, and pairing it with a clean, humanist sans
(e.g. system font stack or "Inter") for body copy — confirm this deviation with Tieho
before finalising rather than assuming it.

Fallback stack for `@font-face`:
```css
font-family: "Tw Cen MT", "Century Gothic", "URW Gothic", Verdana, sans-serif;
```

Tw Cen MT is a licensed Microsoft font family (bundled with Windows/Office) — confirm
Giri Group holds appropriate rights to embed it via `@font-face` on a public website
before shipping to production; if not, "Century Gothic" or a metric-compatible
alternative (e.g. Google Fonts "Poppins" or "Josefin Sans" have a similar geometric
sans character) is the safer substitute.

## Tone of voice (inferred from the company profile — confirm with client)

Plain, factual, standards-led. Sentences state qualifications and international
frameworks (ISO, OGC, ICAO, AFREF, WHO RED) directly rather than using marketing
superlatives. The website copy should keep this register — no invented taglines like
"world-class" or "cutting-edge" beyond what's already in the source material.
