# Exoria Esports website

A plain HTML, CSS and JavaScript website. There is no build step.

## Files

- `index.html` — main page (home + all sections)
- `style.css` — design
- `main.js` — language switch (English / German) and application form
- `favicon.svg` — browser tab icon
- `404.html` — branded not-found page
- `robots.txt` and `sitemap.xml` — search engine files
- `og.jpg` — link preview image for Discord, X and others (1200 x 630)
- `_headers` — security headers for Cloudflare Pages

## Roster structure

- **Team (main roster)**: Sankidd, Nickabii, Smoufo
- **Academy**: Marre, Roze, Th3ben
- **Staff**: Kellerbs, CroWw, Abdzz, Garz, Abii, Rxzyyyy

## Publish on Cloudflare Pages

1. Files live in this repository (branch `main`).
2. Cloudflare Pages project connected to the repo.
3. Settings:
   - Production branch: `main`
   - Build command: `exit 0`
   - Build output directory: `/`
4. Custom domain: `exoria.win`

Every push to `main` deploys automatically.
