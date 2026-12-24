# Muhammad Sufyan — Portfolio

Client-facing portfolio for **Muhammad Sufyan**, a full-stack web and app developer in Islamabad building startup websites, e-commerce experiences, MERN/Flutter apps and AI-powered products.

- Live: https://sufyan-3d-portfolio.vercel.app
- GitHub: https://github.com/Sufyan2256462
- LinkedIn: https://www.linkedin.com/in/m-sufyan-80750a2b0/

## Design

Warm editorial paper, deep green ink, emerald and terracotta — chosen to feel professional and memorable for international startup clients without generic neon gradients. Typography pairs Fraunces display serif with Manrope and JetBrains Mono labels.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Hero, services, selected work, daily concepts, process, about and contact |
| `styles.css` | Responsive design system, accessible focus/contrast, reduced-motion support |
| `script.js` | Renders `projects.json`, dynamic category filters, stats, ticker and reveal motion |
| `projects.json` | Source of truth for profile stats, skills, projects and daily queue |
| `profile.jpg` | Muhammad Sufyan's portrait |

No build step and no heavy animation libraries. Content remains visible if JavaScript or web fonts fail.

## Add a project

Add one object to the top of `"projects"` in `projects.json`:

```json
{
  "title": "Example Startup Website Concept",
  "description": "Original independent concept demo for a newly launched business.",
  "category": "Website",
  "tech": ["HTML", "CSS", "JavaScript"],
  "github": "https://github.com/Sufyan2256462/example",
  "live": "https://example.vercel.app",
  "accent": "#0b6b57"
}
```

New categories automatically get a filter button. Use `"live": null` when there is no live demo; never invent a URL, client, review, statistic or result. Independent concept work must be labelled as such.

Update `profile.publicRepos` when the verified GitHub count changes. Featured-build and live-demo counts are calculated from `projects.json`.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` as a file also works through the fallback data in `script.js`, but the deployed site always reads `projects.json` first.

## Deploy

This repository is connected to Vercel. Pushing to `main` triggers a production deployment to https://sufyan-3d-portfolio.vercel.app.
