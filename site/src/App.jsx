import { useMemo, useRef, useState } from "react";
import { EmptyState } from "@kareem/portfolio-ui";
import { CLAIM, HERO, PROJECTS } from "./data.js";

const STATUS_OPTIONS = [
  { id: "all", label: "Everything" },
  { id: "live", label: "Live" },
  { id: "development", label: "In development" },
];

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M2 10L10 2M10 2H4M10 2v6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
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
      if (status !== "all" && project.status !== status) return false;
      if (needle) {
        const haystack = `${project.title} ${project.question} ${project.category} ${project.figureLabel}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [category, status, query]);

  const isFiltered = category !== "all" || status !== "all" || query.trim() !== "";
  const featured = PROJECTS.filter((project) => project.featured);

  function clearFilters() {
    setCategory("all");
    setStatus("all");
    setQuery("");
    searchRef.current?.focus();
  }

  return (
    <div className="page">
      <a className="skip" href="#work">
        Skip to the work
      </a>

      <header className="top">
        <div className="top-id">
          <p className="name">Kareem Mahmoud</p>
          <p className="role">Data and analytics, Cairo</p>
        </div>
        <nav className="top-nav" aria-label="Elsewhere">
          <a href="https://github.com/Kareem-mahmoud-A">GitHub</a>
          <a href="/cv.pdf">CV</a>
          <a href="mailto:kareemalzouhary@gmail.com">Email</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="claim">
        <p className="eyebrow">Selected work · eleven projects</p>
        <h1 id="claim">{CLAIM}</h1>
        <p className="hero-sub">
          Third-year AI student. Each project below names its data and its licence, states the number it claims,
          and says where that number stops holding.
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

      <section className="featured" aria-labelledby="featured-title">
        <h2 id="featured-title" className="section-title">
          Three to start with
        </h2>
        <div className="cards">
          {featured.map((project) => (
            <article className="card" key={project.id}>
              <a className="card-link" href={project.href}>
                <img src={project.thumb} alt={project.thumbAlt} width="1200" height="750" loading="lazy" />
                <span className="card-cat">{project.category}</span>
                <span className="card-title">{project.title}</span>
                <span className="card-q">{project.question}</span>
                <span className="card-fig">
                  <b>{project.figure}</b> {project.figureLabel}
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <div className="work-head">
          <h2 id="work-title" className="section-title">
            The index
          </h2>
          <p className="work-note">
            Filter by what the project is, or by whether it is running. Every row opens the work itself.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter the projects">
          <div className="chips" role="group" aria-label="Category">
            <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
              All work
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

          <div className="chips status" role="group" aria-label="Status">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={status === option.id}
                onClick={() => setStatus(status === option.id ? "all" : option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="search">
            <label htmlFor="q">Search the questions</label>
            <input
              id="q"
              ref={searchRef}
              type="search"
              value={query}
              placeholder="retention, forecast, Arabic…"
              autoComplete="off"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <p className="count" aria-live="polite">
          {shown.length} of {PROJECTS.length} projects
          {isFiltered ? (
            <button type="button" className="clear" onClick={clearFilters}>
              Clear filters
            </button>
          ) : null}
        </p>

        {shown.length === 0 ? (
          <EmptyState>
            <p>
              Nothing matches “{query.trim() || (category !== "all" ? category : "")}
              {query.trim() && status !== "all" ? "” and the chosen status" : "”"}.
            </p>
            <p className="empty-hint">Every project is still in the index; clear the filters to see all {PROJECTS.length}.</p>
            <button type="button" className="clear" onClick={clearFilters}>
              Clear filters
            </button>
          </EmptyState>
        ) : (
          <ul className="rows">
            {shown.map((project) => (
              <li key={project.id}>
                <a className="row" href={project.href}>
                  <span className="row-left">
                    <span className="row-title">{project.title}</span>
                    <span className="row-cat">
                      {project.category}
                      {project.status === "development" ? " · in development" : ""}
                    </span>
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
          Data and licence are named on every project page. Where a number is an assumption rather than a
          measurement, the page says so.
        </p>
        <p className="foot-links">
          <a href="mailto:kareemalzouhary@gmail.com">kareemalzouhary@gmail.com</a>
          <a href="https://github.com/Kareem-mahmoud-A">github.com/Kareem-mahmoud-A</a>
        </p>
      </footer>
    </div>
  );
}
