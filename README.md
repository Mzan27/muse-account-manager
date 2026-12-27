# Multi Account Manager — Muse Workspace (PWA)

A mobile-first Progressive Web App for organizing Muse AI account profiles in **English** and **Khmer (ខ្មែរ)**.

## Included Features
- **Home Dashboard**: Live stats (`Total`, `Services`, `Open`, `Pinned`), quick `Continue` banner, Quick Actions, Recent profiles, and account preview list.
- **Accounts Manager**: Add, edit, duplicate, pin, search, filter (`All`, `Page open`, `Never opened`, `Pinned`), 3-dot context menu, and bulk selection (`Pin`, `Set Idle`, `Delete`).
- **Batch Profile Creator**: Create up to 100 organized workspace profiles at once with custom prefix, start number, zero-padding (`Muse 01`), tag, service, URL, auto-pin, and live name preview.
- **Workspace Grid**: Responsive grid view with density toggle (`Auto`, `2×`, `3×`), search, filters, and quick launch buttons.
- **Backup & Export**: Export JSON backups, export CSV spreadsheets (with UTF-8 BOM for Khmer in Excel), import JSON (`Merge` or `Replace`), copy backup JSON to clipboard, load sample profiles, or clear local storage.
- **Bilingual & Themeable**: Instant `ENGLISH` / `ខ្មែរ` switcher and Light / Dark mode toggle.
- **PWA Support**: Includes `manifest.json`, `sw.js`, and `icon.svg` for installing on phones or desktops when hosted over HTTPS.

## Important Note
All profile data is stored locally in your browser (`localStorage`). Standard web browsers isolate cookies per domain (not per card inside the same browser profile), so launching a workspace opens its URL in a new tab. Avoid storing raw passwords in profile notes.

## Deploy

### GitHub Pages
- Live URL (after enabling Pages on `main` / `/`): `https://mzan27.github.io/muse-account-manager/`
- All asset paths in `index.html`, `manifest.json`, and `sw.js` are relative (`./`), so subpath hosting works out of the box.

### Vercel
- Import `Mzan27/muse-account-manager` in Vercel (Framework Preset: **Other**, no build step required).
- Includes `vercel.json` for proper `sw.js` and `manifest.json` headers.

## Quick Local Run
```bash
cd muse-account-manager
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
