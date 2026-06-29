import { projects } from "../data/projects";
import type { Project, ProjectCategory } from "../types";
import { esc } from "../utils/dom";

const categories: (ProjectCategory | "All")[] = [
  "All",
  "Research",
  "Data & AI",
  "Web & Apps",
  "Games",
];

const githubIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3.01-.4c1.02 0 2.05.13 3.01.4 2.29-1.53 3.3-1.21 3.3-1.21.66 1.66.25 2.88.12 3.18.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.21.68.83.56A12.01 12.01 0 0 0 24 12.29C24 5.78 18.63.5 12 .5Z"/></svg>`;
const liveIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;

function projectCard(p: Project): string {
  const tags = p.tags
    .map((t) => `<span class="chip">${esc(t)}</span>`)
    .join("");

  const repoLink = p.repo
    ? `<a class="proj-card__link" href="${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} on GitHub">${githubIcon}<span>Code</span></a>`
    : "";
  const liveLink = p.live
    ? `<a class="proj-card__link" href="${p.live}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} live demo">${liveIcon}<span>Live</span></a>`
    : "";

  return /* html */ `
    <article class="proj-card reveal${p.featured ? " proj-card--featured" : ""}" data-category="${esc(p.category)}">
      <div class="proj-card__top">
        <span class="proj-card__cat">${esc(p.category)}</span>
        <span class="proj-card__year">${esc(p.year)}</span>
      </div>
      <h3 class="proj-card__name">${esc(p.name)}</h3>
      <p class="proj-card__desc">${esc(p.description)}</p>
      <div class="proj-card__tags">${tags}</div>
      <div class="proj-card__links">
        ${repoLink}${liveLink}
        ${!p.repo && !p.live ? '<span class="proj-card__muted">Private / coursework</span>' : ""}
      </div>
    </article>
  `;
}

export function renderProjects(): string {
  const filters = categories
    .map(
      (c, i) =>
        `<button class="filter${i === 0 ? " is-active" : ""}" data-filter="${esc(c)}">${esc(c)}</button>`,
    )
    .join("");

  const cards = projects.map(projectCard).join("");

  return /* html */ `
    <section class="section" id="projects">
      <div class="section__head reveal">
        <span class="section__index">04</span>
        <h2 class="section__title">Projects</h2>
        <p class="section__lede">A selection of what I've built — most are open source on GitHub.</p>
      </div>
      <div class="filters reveal" id="project-filters">${filters}</div>
      <div class="proj-grid" id="project-grid">${cards}</div>
    </section>
  `;
}

/** Category filtering for the projects grid. */
export function initProjectFilters(): void {
  const filterBar = document.getElementById("project-filters");
  const grid = document.getElementById("project-grid");
  if (!filterBar || !grid) return;

  const cards = Array.from(
    grid.querySelectorAll<HTMLElement>(".proj-card"),
  );

  filterBar.addEventListener("click", (e) => {
    const btn = e.target;
    if (!(btn instanceof HTMLElement) || !btn.dataset.filter) return;

    filterBar
      .querySelectorAll(".filter")
      .forEach((f) => f.classList.remove("is-active"));
    btn.classList.add("is-active");

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const show = filter === "All" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);
    });
  });
}
