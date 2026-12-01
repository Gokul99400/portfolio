# S. Gokul Kumar — portfolio preview

This is a local redesign preview made from a separate copy of the existing portfolio. It uses HTML, CSS, and vanilla JavaScript; no deployment or GitHub Pages configuration is included.

## Run locally

From this directory, run:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000` in a browser. You can also open `index.html` directly, but a local server is recommended for consistent asset and PDF behavior.

## Existing assets used

- `assets/profile-photo.jpg` — profile portrait.
- `assets/Gokul_Kumar_S_Resume.pdf` — existing resume, used by both view and download actions.
- `assets/image.png` — existing ThinkPlacement homepage screenshot, displayed in a browser-style frame with click-to-enlarge.
- `assets/saathi_1_welcome.png` and `assets/saathi_2_recommendations.png` — actual TNEA counselling project interface images, with click-to-enlarge previews.
- `assets/favicon.png` — existing favicon.

## Screenshots still needed

The existing ThinkPlacement homepage screenshot is included as the main project image. The live application could not be reached from this environment to capture more screens, so its supporting gallery uses labeled placeholders rather than fabricated product screens. To complete it, add genuine screenshots of the student dashboard, learning interface, and mock assessment or analytics interface. No ThinkPlacement GitHub link is shown because a repository URL was not provided or verified.

Road to Wealth uses a typographic cover explicitly labeled as a cover, not an application screenshot. No event photos or achievement certificate previews were supplied, so none are presented.

## Interactions

- Sticky navigation with active-section indication and responsive menu.
- Light/dark theme toggle, with preference saved when browser storage is available.
- Project detail dialogs and image preview for the real TNEA screenshots.
- Reduced-motion support, reveal transitions, and back-to-top control.
- Contact form validates fields and opens a prefilled `mailto:` message; it does not submit to a server.
- View and download resume actions reference the original PDF filename.

The original checkout and deployed site have not been changed by this preview.
