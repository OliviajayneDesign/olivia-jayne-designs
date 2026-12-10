# Olivia Jayne Designs — Editorial Whimsy Refresh

This is a static website update package for the existing Olivia Jayne Designs site.

## Design direction
- Preserves the exact OJ floral monogram artwork supplied by Olivia. The original mark's shape and proportions are unchanged; only its background is made transparent and its fill is recoloured to the approved rust from the palette.
- Uses the existing brand palette: olive `#746D4A`, dusty slate blue `#727B90`, warm cream `#E5DAC8`, rust `#894923`, and deep charcoal `#453F30`.
- Editorial serif typography, expressive organic colour fields, subtle line flourishes, generous spacing, and responsive desktop/mobile layouts.
- No stock-photo filler, mushrooms, or invented portfolio photography. The featured Better Hair Days project uses the supplied project images.

## Files
- `index.html` — refreshed homepage
- `styles.css` — full responsive design system
- `script.js` — mobile navigation and small interactions
- `projects/better-hair-days.html` — matching project case study
- `assets/` — logo, icons, project images and decorative assets

## Preview locally
Open `index.html` in a browser. Internet access is needed for the Google Fonts; system serif/sans fallbacks are included.

## Deploy to the existing Cloudflare Pages site
1. Download and extract this ZIP.
2. In the existing GitHub repository, replace the website files with the files and folders from the extracted package. Keep the folder structure intact.
3. Commit and push the changes to the branch Cloudflare Pages already deploys from.
4. Cloudflare Pages should build and publish automatically using the current project settings.

Do not upload the ZIP itself as the website. Extract it first. If your current repository has additional pages or configuration files not included here, keep those files when copying this update.
