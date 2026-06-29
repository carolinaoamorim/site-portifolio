import { profile } from "../data/profile";
import { esc } from "../utils/dom";

export function renderHero(): string {
  const socials = profile.socials
    .map(
      (s) => `
      <a class="icon-btn" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">
        ${s.icon}
      </a>`,
    )
    .join("");

  return /* html */ `
    <section class="hero" id="top">
      <div class="hero__grid">
        <div class="hero__text reveal">
          <p class="hero__eyebrow">Hi, I'm</p>
          <h1 class="hero__name">${profile.name}</h1>
          <h2 class="hero__roles">
            <span class="hero__roles-static">A</span>
            <span class="hero__roles-typed" id="typed-role" aria-live="polite"></span>
            <span class="hero__caret" aria-hidden="true"></span>
          </h2>
          <p class="hero__tagline">${esc(profile.tagline)}</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="#projects">View my work</a>
            <a class="btn btn--ghost" href="${profile.resumeUrl}" target="_blank" rel="noopener">
              Résumé
            </a>
          </div>
          <div class="hero__socials">${socials}</div>
        </div>

        <div class="hero__media reveal">
          <div class="hero__photo-wrap">
            <img
              class="hero__photo"
              src="${profile.photo}"
              alt="Portrait of ${profile.name}"
              loading="eager"
              decoding="async"
            />
            <span class="hero__ring" aria-hidden="true"></span>
          </div>
          <div class="hero__location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            ${esc(profile.location)}
          </div>
        </div>
      </div>
      <a class="hero__scroll" href="#about" aria-label="Scroll to about">
        <span></span>
      </a>
    </section>
  `;
}

/** Rotating type-on/type-off effect for the hero roles. */
export function initTypewriter(): void {
  const el = document.getElementById("typed-role");
  if (!el) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReduced) {
    el.textContent = profile.roles[0] ?? "";
    return;
  }

  const words = profile.roles;
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = (): void => {
    const word = words[wordIndex] ?? "";
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 90;

    if (!deleting && charIndex === word.length) {
      delay = 1600;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }
    window.setTimeout(tick, delay);
  };

  tick();
}
