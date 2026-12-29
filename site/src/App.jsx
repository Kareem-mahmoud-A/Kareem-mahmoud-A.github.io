import { useMemo, useRef, useState } from "react";
import { EmptyState } from "@kareem/portfolio-ui";
import { CLAIM, HERO, PROJECTS } from "./data.js";

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M2 10L10 2M10 2H4M10 2v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);

  const categories = useMemo(() => {
    const seen = [];
    for (const project of PROJECTS) if (!seen.includes(project.category)) seen.push(project.category);
    return seen;
  }, []);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (category !== "all" && project.category !== category) return false;
      if (needle) {
        const haystack = `${project.title} ${project.question} ${project.category} ${project.figureLabel}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [category, query]);

  const isFiltered = category !== "all" || query.trim() !== "";
  const featured = PROJECTS.filter((project) => project.featured);

  function clearFilters() {
    setCategory("all");
    setQuery("");
    searchRef.current?.focus();
  }

  return (
    <div className="site">
      <a className="skip" href="#work">
        Skip to projects
      </a>

      <div className="hero-band">
        <div className="container">
          <header className="top">
            <div className="top-id">
              <div className="monogram" aria-hidden="true">K</div>
              <div>
                <p className="name">Kareem Mahmoud</p>
                <p className="role">Data Analyst &amp; Machine Learning Engineer · Cairo</p>
              </div>
            </div>
            <nav className="top-nav" aria-label="Primary links">
              <a href="#featured">Featured</a>
              <a href="#work">All Projects</a>
              <a href="https://github.com/Kareem-mahmoud-A">GitHub</a>
              <a href="/cv.pdf">CV</a>
              <a className="cta-pill" href="mailto:kareemalzouhary@gmail.com">Contact</a>
            </nav>
          </header>

          <section className="hero" aria-labelledby="claim">
            <p className="eyebrow">Analytics &amp; AI Product Portfolio · {PROJECTS.length} Live Systems</p>
            <h1 id="claim">{CLAIM}</h1>
            <p className="hero-sub">
              Every dashboard and model below names its real data source, validation protocol, and honest limits — built
              with Python, SQL, dbt, scikit-learn, and React.
            </p>

            <ul className="figures">
              {HERO.map((item) => (
                <li key={item.value}>
                  <a href={item.href}>
                    <span className="fig-value">{item.value}</span>
                    <span className="fig-label">{item.label}</span>
                    <span className="fig-source">
                      {item.source} <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <main className="container">
        <section id="featured" className="featured" aria-labelledby="featured-title">
          <div className="sec-head">
            <div>
              <p className="sec-eyebrow">Flagship Products</p>
              <h2 id="featured-title" className="section-title">Selected Analytics &amp; AI Dashboards</h2>
            </div>
            <p className="sec-note">Each product has an independent visual identity tailored to its domain, backed by real exported data and tested across mobile and desktop.</p>
          </div>
          <div className="cards">
            {featured.map((project) => (
              <article className="card" key={project.id}>
                <a className="card-link" href={project.href}>
                  <div className="card-media">
                    <img src={project.thumb} alt={project.thumbAlt} width="1440" height="900" loading="lazy" />
                  </div>
                  <div className="card-body">
                    <span className="card-cat">{project.category}</span>
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-q">{project.question}</p>
                    <div className="card-foot">
                      <span className="card-fig">
                        <b>{project.figure}</b>
                        <small>{project.figureLabel}</small>
                      </span>
                      <span className="demo-cta">Live Demo <Arrow /></span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="sec-head">
            <div>
              <p className="sec-eyebrow">Complete Directory</p>
              <h2 id="work-title" className="section-title">All Dashboards &amp; ML Applications</h2>
            </div>
            <p className="sec-note">Filter by domain or search by metric, method, or language. Every item opens a live interactive demo.</p>
          </div>

          <div className="filters" role="group" aria-label="Filter projects">
            <div className="chips" role="group" aria-label="Category">
              <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
                All ({PROJECTS.length})
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(category === item ? "all" : item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="search">
              <label htmlFor="q" className="sr">Search projects</label>
              <input
                id="q"
                ref={searchRef}
                type="search"
                value={query}
                placeholder="Search retention, RUL, Arabic, SOC…"
                autoComplete="off"
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>

          <p className="count" aria-live="polite">
            Showing {shown.length} of {PROJECTS.length} live projects
            {isFiltered ? (
              <button type="button" className="clear" onClick={clearFilters}>
                Clear filters
              </button>
            ) : null}
          </p>

          {shown.length === 0 ? (
            <EmptyState>
              <p>No projects match “{query.trim() || category}”.</p>
              <button type="button" className="clear" onClick={clearFilters}>
                Reset filters
              </button>
            </EmptyState>
          ) : (
            <ul className="rows">
              {shown.map((project) => (
                <li key={project.id}>
                  <a className="row" href={project.href}>
                    <span className="row-left">
                      <span className="row-title">{project.title}</span>
                      <span className="row-cat">{project.category}</span>
                    </span>
                    <span className="row-q">{project.question}</span>
                    <span className="row-fig">
                      <b>{project.figure}</b>
                      <span>{project.figureLabel}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="foot">
          <p>
            Every project names its dataset, licence, and validation limits. Synthetic commercial demos are clearly labelled.
          </p>
          <p className="foot-links">
            <a href="mailto:kareemalzouhary@gmail.com">kareemalzouhary@gmail.com</a>
            <a href="https://github.com/Kareem-mahmoud-A">github.com/Kareem-mahmoud-A</a>
            <a href="/cv.pdf">Resume (PDF)</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
