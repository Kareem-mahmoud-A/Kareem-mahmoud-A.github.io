# kareem-mahmoud-a.github.io

My portfolio, served by GitHub Pages from `main` at <https://kareem-mahmoud-a.github.io/>.

Plain static files. No framework, no build step, no dependencies, no analytics, no cookies and no
external requests: the pages use system fonts, ship their own SVG favicon, and load nothing from a
third-party domain.

## Layout

```
index.html              home page: hero, featured work, filterable index, practice, skills, about, contact
styles.css              one stylesheet for every page, dark first, light theme via prefers-color-scheme
projects/*.html         one page per project: problem, data, method, results, limitations
img/*.webp              previews of the live demos, 1200 px wide
404.html                not-found page, served by GitHub Pages for unknown paths
sitemap.xml, robots.txt search-engine entry points
favicon.svg             icon; apple-touch-icon.png is the iOS tile
og-image.png            1200x630 link preview
cv.pdf                  the CV linked from the home page
shot-*.png              screenshots referenced by the project repositories' READMEs; keep them
```

## Editing

Edit the HTML directly and commit. There is no generator to run and nothing to install.

Every project page follows the same order, so a reader can compare two projects: the question, the
result, the data and its licence, the method, the numbers, then the limitations in plain language.
Numbers are copied from each project's own README and metrics file, and a number that cannot be
traced back to one of those is not allowed on the page.

`shot-*.png` are referenced by raw URL from the project repositories' READMEs. Deleting them breaks
images on GitHub, so they stay even though the site itself now uses `img/*.webp`.

## Deployment

GitHub Pages builds from `main` on every push. No workflow file is involved, and no action needs to
be configured.
