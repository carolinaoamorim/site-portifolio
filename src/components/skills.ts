import { languages, skillGroups } from "../data/skills";
import { esc } from "../utils/dom";

export function renderSkills(): string {
  const groups = skillGroups
    .map(
      (g) => `
      <div class="skill-group reveal">
        <h3 class="skill-group__title">${esc(g.title)}</h3>
        <div class="skill-group__items">
          ${g.items.map((i) => `<span class="chip chip--lg">${esc(i)}</span>`).join("")}
        </div>
      </div>`,
    )
    .join("");

  const langs = languages
    .map(
      (l) => `
      <div class="lang reveal">
        <div class="lang__head">
          <span class="lang__name">${esc(l.language)}</span>
          <span class="lang__level">${esc(l.level)}</span>
        </div>
        <div class="lang__bar">
          <span class="lang__fill" style="--pct:${l.proficiency}%"></span>
        </div>
      </div>`,
    )
    .join("");

  return /* html */ `
    <section class="section" id="skills">
      <div class="section__head reveal">
        <span class="section__index">05</span>
        <h2 class="section__title">Skills &amp; Languages</h2>
      </div>
      <div class="skills__layout">
        <div class="skills__tech">${groups}</div>
        <div class="skills__langs">
          <h3 class="skill-group__title reveal">Spoken languages</h3>
          ${langs}
        </div>
      </div>
    </section>
  `;
}
