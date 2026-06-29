import { education } from "../data/education";
import { experience, research } from "../data/experience";
import { esc } from "../utils/dom";

const repoIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3.01-.4c1.02 0 2.05.13 3.01.4 2.29-1.53 3.3-1.21 3.3-1.21.66 1.66.25 2.88.12 3.18.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.21.68.83.56A12.01 12.01 0 0 0 24 12.29C24 5.78 18.63.5 12 .5Z"/></svg>`;

export function renderExperience(): string {
  const items = experience
    .map(
      (item) => `
      <article class="tl-card reveal">
        <div class="tl-card__head">
          <h3 class="tl-card__role">${esc(item.role)}</h3>
          <span class="tl-card__period">${esc(item.period)}</span>
        </div>
        <p class="tl-card__org">${esc(item.organization)} · ${esc(item.location)}</p>
        <p class="tl-card__summary">${esc(item.summary)}</p>
        <ul class="tl-card__bullets">
          ${item.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
        ${
          item.photo
            ? `<figure class="tl-card__media">
                 <img src="${item.photo.src}" alt="${esc(item.photo.caption ?? item.organization)}" loading="lazy" decoding="async" />
                 ${item.photo.caption ? `<figcaption>${esc(item.photo.caption)}</figcaption>` : ""}
               </figure>`
            : ""
        }
      </article>`,
    )
    .join("");

  const eduCards = education
    .map(
      (e) => `
      <article class="edu-card reveal">
        ${e.logo ? `<div class="edu-card__logo"><img src="${e.logo}" alt="${esc(e.institution)} logo" loading="lazy" /></div>` : ""}
        <div class="edu-card__body">
          <h3 class="edu-card__inst">${esc(e.institution)}</h3>
          <p class="edu-card__cred">${esc(e.credential)}</p>
          <p class="edu-card__meta">${esc(e.period)} · ${esc(e.location)}</p>
          ${e.highlight ? `<span class="badge">${esc(e.highlight)}</span>` : ""}
        </div>
      </article>`,
    )
    .join("");

  return /* html */ `
    <section class="section" id="experience">
      <div class="section__head reveal">
        <span class="section__index">02</span>
        <h2 class="section__title">Experience &amp; Education</h2>
      </div>

      <div class="exp__layout">
        <div class="exp__col">
          <h3 class="exp__subhead reveal">Professional</h3>
          ${items}
        </div>
        <div class="exp__col">
          <h3 class="exp__subhead reveal">Education</h3>
          <div class="edu__list">${eduCards}</div>
        </div>
      </div>
    </section>
  `;
}

export function renderResearch(): string {
  const items = research
    .map(
      (r) => `
      <article class="research-card reveal">
        <div class="research-card__glow" aria-hidden="true"></div>
        <span class="research-card__tag">Research</span>
        <h3 class="research-card__title">${esc(r.title)}</h3>
        <p class="research-card__inst">${esc(r.institution)} · ${esc(r.location)}</p>
        <span class="research-card__period">${esc(r.period)}</span>
        <ul class="research-card__bullets">
          ${r.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
        ${
          r.repo
            ? `<a class="link-pill" href="${r.repo}" target="_blank" rel="noopener noreferrer">${repoIcon}<span>Explore the code</span></a>`
            : ""
        }
        ${
          r.photos && r.photos.length
            ? `<div class="research-card__gallery">
                 ${r.photos
                   .map(
                     (p) => `<figure class="research-card__shot">
                       <img src="${p.src}" alt="${esc(p.caption ?? r.institution)}" loading="lazy" decoding="async" />
                       ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}
                     </figure>`,
                   )
                   .join("")}
               </div>`
            : ""
        }
      </article>`,
    )
    .join("");

  return /* html */ `
    <section class="section" id="research">
      <div class="section__head reveal">
        <span class="section__index">03</span>
        <h2 class="section__title">Research</h2>
      </div>
      <div class="research__grid">${items}</div>
    </section>
  `;
}
