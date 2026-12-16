# Muhammad Sufyan — 3D Motion Portfolio

A dark, cinematic, motion-first portfolio for **Muhammad Sufyan** — CS student,
Web & App Developer (MERN Stack · Flutter · Firebase · OpenAI API Integration),
App Development Intern at NEi.

- GitHub: https://github.com/Sufyan2256462 (17 public repositories)
- Live: _deploy to Vercel and paste the URL here_
- LinkedIn: _add URL here, then swap the placeholder buttons (see below)_

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: hero, about, projects, daily build, contact |
| `styles.css` | Dark cinematic theme, responsive layout, reduced-motion support |
| `script.js` | Three.js 3D hero, GSAP scroll motion, filters, card tilt, data rendering |
| `projects.json` | **Edit this to add projects** — no code changes needed |

No build step. Three.js + GSAP load from CDN, with graceful fallbacks:
if the CDNs or WebGL fail, the CSS aurora background and fully visible
content remain. `prefers-reduced-motion` disables the 3D scene and animations.

## Run locally

Just open `index.html` in a browser — it works as a static file
(`script.js` contains a fallback copy of the data, because browsers block
`fetch()` of JSON from `file://`).

For the exact deployed behaviour, serve it:

```bash
cd sufyan-3d-portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Vercel

**Option A — GitHub import (recommended for daily updates)**

1. Push this folder to a GitHub repo, e.g. `Sufyan2256462/3d-portfolio`.
2. Go to [vercel.com/new](https://vercel.com/new) → **Import** that repo.
3. Framework Preset: **Other**. Build Command: *(empty)*. Output Directory: *(empty / root)*.
4. Click **Deploy**. You get a free `https://<project>.vercel.app` URL.
5. Every future `git push` auto-deploys — perfect for the daily project rhythm.

**Option B — Vercel CLI**

```bash
npm i -g vercel
cd sufyan-3d-portfolio
vercel --prod
```

**Custom domain:** Vercel project → Settings → Domains → add your domain
and follow the DNS instructions. The free `*.vercel.app` subdomain works
until then.

## Add a daily project (the 30-second workflow)

1. Build the project, push its code to GitHub, deploy it (get the live URL).
2. Open **`projects.json`** and add one object at the **top** of `"projects"`:

```json
{
  "title": "AI Resume Analyzer",
  "description": "Upload a resume, get a score, missing keywords and AI improvement tips.",
  "category": "AI",
  "tech": ["React", "Node.js", "OpenAI API"],
  "github": "https://github.com/Sufyan2256462/ai-resume-analyzer",
  "live": "https://ai-resume-analyzer.vercel.app",
  "accent": "#7c5cff"
}
```

3. Remove it from `"dailyQueue"` if it was queued there, add the next idea.
4. Commit + push → Vercel redeploys automatically. Done.

Field notes:

- `category` drives the filter buttons — use `Web`, `AI`, `Mobile` or `3D`
  (a new category works too, it just won't have a filter button until you
  add one in `index.html`).
- `live: null` shows "Live demo soon" instead of a link — never fake a URL.
- `accent` is the card's glow colour (any hex).
- Keep `FALLBACK_DATA` in `script.js` roughly in sync if you want the
  `file://` preview to match; the deployed site always reads `projects.json`.

## Add the LinkedIn link

Search `index.html` for `data-placeholder="linkedin"` (two buttons: hero +
contact). Replace `href="#"` with the real LinkedIn URL and remove the
`btn-placeholder` class and "— soon" text. Also set `"linkedin"` in
`projects.json` for the record.

## Featured projects

Real repositories, linked to source: Apecify Social Media Mini, Apecify
School Management System, Mood-Bot, 3D Creator Studio, Medical Billing
Smart Scanner, Quiz Generator using AI. Queued next: AI Resume Analyzer,
AI Interview Simulator.

## Accessibility & performance

Semantic HTML, skip link, alt text, visible focus states, keyboard-friendly
filters/nav, `prefers-reduced-motion` respected, particle count reduced on
mobile, rendering pauses when the tab is hidden, no build tooling, and the
whole site is four small files plus two CDN libraries.
