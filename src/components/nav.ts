import { profile } from "../data/profile";

interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function renderNav(): string {
  const links = navLinks
    .map(
      (link) =>
        `<li><a class="nav__link" href="#${link.id}" data-nav="${link.id}">${link.label}</a></li>`,
    )
    .join("");

  return /* html */ `
    <header class="nav" id="nav">
      <div class="nav__inner">
        <a class="nav__brand" href="#top" aria-label="Back to top">
          <span class="nav__brand-mark">CA</span>
          <span class="nav__brand-name">${profile.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav__links" id="nav-links">${links}</ul>
        </nav>
        <button class="nav__toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `;
}

/** Wire up the mobile toggle and scroll-spy active-link behavior. */
export function initNav(): void {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  const nav = document.getElementById("nav");

  toggle?.addEventListener("click", () => {
    const open = links?.classList.toggle("is-open") ?? false;
    toggle.setAttribute("aria-expanded", String(open));
  });

  links?.addEventListener("click", (e) => {
    if (e.target instanceof HTMLElement && e.target.matches(".nav__link")) {
      links.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });

  // Shrink nav on scroll.
  window.addEventListener(
    "scroll",
    () => {
      nav?.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true },
  );

  // Scroll-spy: highlight the section currently in view.
  const linkEls = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".nav__link"),
  );
  const sections = navLinks
    .map((l) => document.getElementById(l.id))
    .filter((el): el is HTMLElement => el !== null);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            linkEls.forEach((a) =>
              a.classList.toggle("is-active", a.dataset.nav === id),
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => spy.observe(s));
  }
}
