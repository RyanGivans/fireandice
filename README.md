# Fire & Ice Restaurant & Bar

A custom, cinematic, multi-page website for Fire & Ice Restaurant & Bar inside the Oasis Hotel & Convention Center in Springfield, Missouri.

## What is included

- **Home** — immersive brand story, custom no-people elemental hero, cinematic entry, and primary reservation journey
- **Menus** — complete lunch, dinner, cocktails, wine, beer, and spirits in compact clickable accordions
- **Experiences** — ice bar, elemental atmosphere, interactive presentations, and hospitality
- **Gallery** — a large all-local image library with category filtering, editorial masonry layout, and full-screen lightbox
- **Private Dining** — event positioning, planning process, and email-based inquiry form
- **Our Story** — brand narrative and service values
- **Visit** — hours, location, directions, contact information, and reservations

## Signature motion system

The Fire & Ice theme is expressed through atmosphere rather than a bright red/blue split:

- drifting ember and crystal particles
- subtle heat-haze displacement over the warm side of the hero
- animated fog and frost layers
- mouse-responsive hero perspective
- an interactive Fire-to-Ice reveal section
- restrained 3D card movement
- reflective button sweeps
- scroll-triggered transitions and parallax
- reduced-motion support for accessibility

## Technical approach

This is a dependency-free static site built with semantic HTML, modern CSS, SVG filters, Canvas, and small vanilla JavaScript modules. It does not require a paid theme, page builder, database, or runtime build step.

All core photography used by the site is stored locally inside `assets/images`. That means the gallery, hero, and page imagery deploy directly with GitHub Pages and do not depend on outside hotlinked image URLs.

## Preview locally

The ZIP is self-contained. Start a static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy with GitHub Pages

1. Copy the contents of this folder into the repository root.
2. Commit and push the files to `main` using GitHub Desktop.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. The included `Deploy Fire & Ice to GitHub Pages` workflow publishes the checked-in site exactly as uploaded.

This package intentionally includes only the Pages deployment workflow. The older development-only quality workflow was removed so it will not produce the previous GitHub Actions error.

## Production launch checklist

- Confirm final menu items and prices.
- Confirm operating hours and reservation URL.
- Confirm the private-dining inquiry email address.
- Connect the `oasisfireandice.com` custom domain.
- Add analytics and consent controls if desired.
- Replace or supplement gallery assets as new professional photography becomes available.
- Complete final accessibility and device review on the production domain.


## Bella’s Pizzeria

The Bella’s website lives in `bellas/` and deploys with the existing GitHub Pages workflow. Open `/bellas/` beneath the deployed Fire & Ice website. The Fire & Ice desktop navigation, mobile menu and footer link to it. Bella’s has a return link to Fire & Ice in its footer.

Bella’s keeps its own HTML, CSS, JavaScript, fonts, images and licensed racing video. It includes daily specials before the menu, five configurable Race Day Packages, a local order list called **Your Starting Lineup**, and larger-order catering contact links. The order list is saved in the visitor’s browser and customers call to place their orders.

Update menu items, prices, daily specials and packages in `bellas/app.js`. Page copy and contact details live in `bellas/index.html`. Styling is in `bellas/style.css`. Motion respects the visitor’s reduced-motion preference and also has a pause control. Food and portrait imagery is illustrative. Racing footage is licensed stock, rather than footage of a particular Low-owned horse.

Run `node --check bellas/app.js`, `node --check assets/js/main.js`, `python scripts/validate.py`, and `node scripts/validate-menu.js` before publishing changes.

Bella’s food-first design includes five illustrated food photographs, a ticket-logo entrance, a direct today’s-deal call button, all five packages in a responsive comparison, pickup details and a persistent ordering bar. New food images are clearly described as illustrative and can be replaced with actual restaurant photography using the same asset filenames. The heritage text does not identify the pictured horse as Bella or assert an unconfirmed naming history.
