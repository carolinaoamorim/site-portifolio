import "./style.css";

import { initNav, renderNav } from "./components/nav";
import { initTypewriter, renderHero } from "./components/hero";
import { renderAbout } from "./components/about";
import { renderExperience, renderResearch } from "./components/timeline";
import { initProjectFilters, renderProjects } from "./components/projects";
import { renderSkills } from "./components/skills";
import { renderContact, renderFooter } from "./components/contact";
import { initReveal } from "./utils/reveal";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app mount point not found");

app.innerHTML = [
  renderNav(),
  '<main id="main">',
  renderHero(),
  renderAbout(),
  renderExperience(),
  renderResearch(),
  renderProjects(),
  renderSkills(),
  renderContact(),
  "</main>",
  renderFooter(),
].join("");

// Behavior
initNav();
initTypewriter();
initProjectFilters();
initReveal();

// Current year in footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
