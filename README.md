# Hugh Benedict Abante — Web Portfolio

Zero-dependency static web portfolio featuring an **Editorial Architectural** 5-tab layout (`Intro`, `Experience`, `Projects`, `Credentials`, `About`), interactive sub-tab filters, an atmospheric telemetry `<canvas>` backdrop, `Ctrl+K` quick-jump palette, and a built-in **Print / Save-as-PDF A4 CV** stylesheet.

## Files
- `index.html` — 5 primary tabs, editorial hero & subject list, project case-study modal, contact composer, and Open Graph metadata.
- `styles.css` — Midnight/cyan/teal/amber editorial design system, responsive breakpoints, and `@media print` A4 CV layout.
- `app.js` — Telemetry `<canvas>` animation, tab/sub-tab router, Command Palette (`Ctrl+K`), live PHT clock, and contact utilities.

## Deploy Free to GitHub Pages (`Hughchie`)
1. Create a new public repository on GitHub named **`Hughchie.github.io`** (or `portfolio`).
2. Push or upload `index.html`, `styles.css`, `app.js`, and `README.md` to the `main` branch root.
3. In GitHub **Settings → Pages**, ensure **Source** is set to **Deploy from a branch** → **`main`** / **`/ (root)`**.
4. Your portfolio will be live at **`https://hughchie.github.io/`** within ~1 minute.

## Printing / Saving as PDF CV
Click **Save CV** in the floating navigation bar (or press `Ctrl+K` → **Print / Save Complete CV as PDF**). The print stylesheet formats Experience, Projects, Education, Certifications, and Skills onto clean white A4 pages.
