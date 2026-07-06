# Giri Group website

Marketing site for Giri Group (Pty) Ltd, trading as Giri Consultants — a Basotho surveying and
GIS consultancy in Lesotho. Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion.

Company copy and brand rules live in [`/docs`](./docs) (`site-content.md`, `brand-guide.md`) —
treat them as the source of truth; do not add facts, statistics, or colours beyond what's there.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run build && npm run start` runs a
production build locally if you want to check real (non-dev-mode) performance.

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in the values you have:

| Variable | Required for | Notes |
|---|---|---|
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | The `/contact` page form to actually submit | Get a free key at [web3forms.com](https://web3forms.com). Without it, the form shows a "not configured yet" notice and falls back to the phone/email already on the page — the site still builds and deploys fine either way. |
| `SITE_URL` | Correct Open Graph/canonical URLs and `sitemap.xml`/`robots.txt` | Set to the production domain once one exists (e.g. `https://girigroup.co.ls`). Falls back to `http://localhost:3000` if unset. |

`.env.local` is gitignored — never commit it. In Vercel, set both variables under
**Project Settings → Environment Variables** for the Production (and Preview, if desired)
environment.

## Deploying to Vercel

No `vercel.json` is needed — this is a stock Next.js App Router project and Vercel detects it
automatically.

**Option A — connect the repo (recommended):** push this project to GitHub/GitLab/Bitbucket,
then import it at [vercel.com/new](https://vercel.com/new). Every push to the default branch
redeploys automatically.

**Option B — CLI:**

```bash
npx vercel        # first run: links the project, deploys a preview
npx vercel --prod # promotes to production
```

Set the environment variables above in the Vercel project before the first production deploy.

## What's still open

- No project photography, staff headshots, or long-form service descriptions have been supplied
  yet — these are intentionally shown as labelled placeholders, not stock imagery or invented
  copy (see `/docs/site-content.md`, "Content gaps to flag to the client").
- The contact map pin (Thaba Bosiu, Boiketlo) is approximate — exact office coordinates aren't
  on file.
