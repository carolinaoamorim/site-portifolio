import { profile } from "../data/profile";
import { esc } from "../utils/dom";

export function renderContact(): string {
  const socials = profile.socials
    .map(
      (s) => `
      <a class="contact__social" href="${s.href}" target="_blank" rel="noopener noreferrer">
        <span class="contact__social-icon">${s.icon}</span>
        <span>${s.label}</span>
      </a>`,
    )
    .join("");

  return /* html */ `
    <section class="section section--contact" id="contact">
      <div class="contact reveal">
        <span class="section__index">06</span>
        <h2 class="contact__title">Let's build something</h2>
        <p class="contact__lede">
          I'm open to internships, research collaborations, and interesting problems.
          The fastest way to reach me is email — I read everything.
        </p>
        <a class="btn btn--primary btn--lg" href="mailto:${profile.email}">${esc(profile.email)}</a>
        <div class="contact__socials">${socials}</div>
      </div>
    </section>
  `;
}

export function renderFooter(): string {
  return /* html */ `
    <footer class="footer">
      <p>© <span id="year"></span> ${esc(profile.fullName)}. Built with TypeScript &amp; Vite.</p>
      <a href="#top" class="footer__top">Back to top ↑</a>
    </footer>
  `;
}
