# kareem-mahmoud-a.github.io

My portfolio, served by GitHub Pages from `main` at <https://kareem-mahmoud-a.github.io/>.

Plain static files. No framework, no build step, no dependencies, no analytics, no cookies. The home
page and every project page ship their own CSS and load nothing from a third-party domain; the four
Arabic dashboards embed their font in the file so they make no external request either.

## Layout

```
index.html              home page: hero, five selected projects, filterable index, contact
assets/                 index-*.css, the stylesheet the home page uses (fonts embedded)
styles.css              the stylesheet the project pages use
projects/*.html         one page per project: problem, data, method, results, numbers, limitations
dashboards/             self-contained dashboards, one folder each
  retail-sales/         English retail dashboard
  clinic-appointments/  English clinic dashboard
  sales-campaign/       English campaign dashboard
  arabic-retail-sales/  Arabic retail dashboard (RTL, embedded font, synthetic data)
  arabic-clinic-appointments/
  arabic-marketing-campaign/
  arabic-pharmacy-sales/
img/*.webp              previews of the live demos, 1200 px wide
img/thumbs/*            thumbnails used by the home page cards
404.html                not-found page, served by GitHub Pages for unknown paths
sitemap.xml, robots.txt search-engine entry points
favicon.svg             icon; apple-touch-icon.png is the iOS tile
og-image.png            1200x630 link preview
design-system.html      the colour, type, table and KPI patterns the dashboards share
cv.pdf                  the CV linked from the home page
shot-*.png              screenshots referenced by the project repositories' READMEs; keep them
```

`assets/index-*.js` are the compiled bundles from the earlier single-page version of the home page.
The home page no longer loads any of them; they are kept because deleting files is not this
repository's habit, and they are harmless.

## Editing

Edit the HTML directly and commit. There is no generator to run and nothing to install. The home
page's filter chips and search box are handled by about forty lines of plain JavaScript at the bottom
of `index.html`; the dashboards each carry their own data inline as JSON, so a dashboard is one file
that can be opened from disk and still works.

Every project page follows the same order, so a reader can compare two projects: the problem, the
data and its licence, the method, the results, the numbers, then the limitations in plain language.
Numbers are copied from each project's own README and metrics file, and a number that cannot be
traced back to one of those is not allowed on the page.

The dashboards are demos with synthetic data. Each one says so in the page, states its assumptions,
and never claims a real business uses it.

## Deployment

GitHub Pages builds from `main` on every push. No workflow file is involved, and no action needs to
be configured.
