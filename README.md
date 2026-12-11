# Osca India Studio — Political Poster & PNG Frame Manager

A mobile-first, offline-capable Progressive Web App (PWA) for managing daily `4:5` campaign posters, `500` numbered leader slots (`#1`–`#500`), dual PNG frame overlays, high-resolution exports, and encrypted Google Drive cloud synchronization.

## Project Structure

- `index.html` — Main HTML shell, modals (Drive Sync Vault, Selected-Photos Share Link, Photo Lightbox, Leader Share Link, Bill PDF Customizer, Admin Security Settings), Client Portal, Share Gallery, Admin View, and embedded Apps Script v5 (`#apps-script-code`).
- `app.js` — Application logic, SHA-256 Admin & Leader security gates, IndexedDB persistence (`OscaIndiaStudioDB_V2`), encrypted Drive endpoint vault, 500-leader directory, Client Portal (`?l=...`), and Selected-Photos Share Gallery (`?share=...`).
- `route-guard.js` — Pre-render URL guard (`is-client-link` / `is-share-link` / `admin-locked`) plus parallel early bundle prefetch for short `?l=` leader links.
- `styles.css` — Layout and dark glass UI styles (`content-visibility: auto`, `.aspect-4-5`, safe-area mobile utilities).
- `tailwind-config.js` — Tailwind CDN theme configuration.
- `manifest.webmanifest` — PWA web app manifest.
- `sw.js` — Service Worker (`osca-indiastudio-app-v44`) for app-shell caching while bypassing Google Apps Script API calls and search-verification files.
- `CNAME` & `.nojekyll` & `.github/workflows/deploy.yml` — Custom domain (`indiastudio.oscaindia.com`) and GitHub Pages deployment config.
- `googlef5157d5a05adca06.html` — Google Search Console ownership verification file.

## Local Preview

```powershell
python -m http.server 8123 --bind 127.0.0.1
```

Open `http://127.0.0.1:8123/` in your browser.
