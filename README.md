# Exoria Esports website

A plain HTML, CSS and JavaScript website. There is no build step.

## Files

- `index.html` is the page
- `css/style.css` is the design
- `js/main.js` is the language switch (English and German) and the application form
- `favicon.svg` is the browser tab icon
- `_headers` adds security settings when the site runs on Cloudflare

## Publish on Cloudflare Pages

1. Put these files in a GitHub repository (branch `main`).
2. In Cloudflare, go to Workers & Pages, create a Pages project and connect the repository.
3. Use these settings:
   - Production branch: `main`
   - Build command: `exit 0`
   - Build output directory: `/`
4. Select Save and Deploy.
5. Open the project's Custom domains tab and add your domain.

Every change you commit to `main` is published automatically.
