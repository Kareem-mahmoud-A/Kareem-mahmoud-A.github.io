# site/ - the source of the front page

The page at https://kareem-mahmoud-a.github.io/ is this app, built and committed to the
repository root. GitHub Pages serves the branch directly, so the built files
(`index.html`, `assets/`, `img/thumbs/`) are tracked at the root as well.

    npm install
    npm run build

Then copy the build to the root and push:

    cp dist/index.html ../index.html
    rm -rf ../assets && cp -r dist/assets ../assets
    mkdir -p ../img/thumbs && cp dist/img/thumbs/*.webp ../img/thumbs/
    git add -A && git commit -m "home: ..." && git push origin HEAD:main

## Where things live

- `src/data.js` - the claim, the four hero figures, and the eleven index rows. Every
  figure in this file was read off the live project site it links to; if a project's
  number changes, change it here and nowhere else.
- `src/App.jsx` - the page: hero, the three featured cards, the index and its filter.
- `src/styles.css` - the page's own styles. Colour, type and spacing come from the shared
  `@kareem/portfolio-ui` package, pinned by tag; nothing here redefines a token.
- `public/img/thumbs/` - the three card thumbnails, 1200x750 crops of the live project
  pages. Replace one when a project's first screen changes.
- `vite.config.js` - base `/`, because the site is served from a domain root.

The filter is the page's only interaction: category chips, status chips and a text search
combine, the count updates, and an empty result says so. It is keyboard reachable and the
unfiltered page is what a visitor sees first.
