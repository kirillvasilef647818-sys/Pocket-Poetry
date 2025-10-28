# Pocket Poetry (Starter)

This is a minimal starter for the Pocket Poetry project. It supports a static export for a quick public preview
(ideal for GitHub Pages). Dynamic features (auth, DB, submissions, competitions) are included as server files
for later use on a VPS (Leg 2).

## Quick start (Leg 1 - static)
```bash
npm install
npm run dev
npm run build && npm run export
```

## Deploy to GitHub Pages
- Set `"homepage"` in package.json to your Pages URL:
  `"homepage": "https://<your-user>.github.io/pocket-poetry"`
- Then: `npm run deploy`

## Full stack (Leg 2)
Use the included `docker-compose.yml`, `Caddyfile`, `prisma/schema.prisma`, and `scripts/seed.ts` on a VPS.
