import { profile } from "../data/profile";

const stats: { value: string; label: string }[] = [
  { value: "8.6", label: "GPA / 10 at Insper" },
  { value: "10+", label: "Shipped projects" },
  { value: "5", label: "Programming languages" },
  { value: "32", label: "ACT — 97th percentile" },
];

export function renderAbout(): string {
  const statCards = stats
    .map(
      (s) => `
      <div class="stat reveal">
        <span class="stat__value">${s.value}</span>
        <span class="stat__label">${s.label}</span>
      </div>`,
    )
    .join("");

  return /* html */ `
    <section class="section" id="about">
      <div class="section__head reveal">
        <span class="section__index">01</span>
        <h2 class="section__title">About me</h2>
      </div>

      <div class="about__grid">
        <div class="about__bio reveal">
          <p>
            I'm a Computer Science student at <strong>Insper</strong> in São Paulo, originally
            from Salvador. I love turning curiosity into working software — whether that's
            simulating <strong>quantum factoring</strong>, modeling diets with linear algebra,
            or shipping full-stack apps.
          </p>
          <p>
            In 2026 I'll be a summer researcher at the <strong>University of Illinois</strong>,
            working on Shor's algorithm and the Quantum Fourier Transform. I'm also a core member
            of the <strong>Insper Fintech League</strong>, where I've built BNPL products with
            QI Tech and run market strategy work.
          </p>
          <p>
            Outside of code, I'm into Formula 1, tennis, travel, and music — and I'm always
            looking for the next hard problem to learn from. My goal: build great products,
            do meaningful research, and one day run my own company.
          </p>
          <div class="about__meta">
            <span>📍 ${profile.location}</span>
            <span>🎓 Insper · CS '28</span>
            <span>🔬 UIUC Summer Research '26</span>
          </div>
        </div>

        <div class="about__stats">
          ${statCards}
        </div>
      </div>
    </section>
  `;
}
