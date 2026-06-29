(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function a(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=a(i);fetch(i.href,o)}})();const g='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3.01-.4c1.02 0 2.05.13 3.01.4 2.29-1.53 3.3-1.21 3.3-1.21.66 1.66.25 2.88.12 3.18.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.21.68.83.56A12.01 12.01 0 0 0 24 12.29C24 5.78 18.63.5 12 .5Z"/></svg>',v='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',l={name:"Carolina Amorim",fullName:"Carolina Oliveira Amorim",roles:["Computer Science Student","Quantum Computing Researcher","Software Engineer","Builder of things"],tagline:"CS student at Insper, incoming summer researcher at the University of Illinois, and Fintech League core member. I turn ideas into software — from quantum factoring simulations to full-stack apps.",location:"São Paulo, Brazil",email:"amorimocarolina@gmail.com",photo:"/img/me.JPG",resumeUrl:"/CarolinaAmorim_Resume.pdf",socials:[{label:"GitHub",href:"https://github.com/carolinaoamorim",icon:g},{label:"LinkedIn",href:"https://www.linkedin.com/in/carolina-amorim-95770534a/",icon:v},{label:"Email",href:"mailto:amorimocarolina@gmail.com",icon:_}]},m=[{id:"about",label:"About"},{id:"experience",label:"Experience"},{id:"research",label:"Research"},{id:"projects",label:"Projects"},{id:"skills",label:"Skills"},{id:"contact",label:"Contact"}];function f(){const t=m.map(e=>`<li><a class="nav__link" href="#${e.id}" data-nav="${e.id}">${e.label}</a></li>`).join("");return`
    <header class="nav" id="nav">
      <div class="nav__inner">
        <a class="nav__brand" href="#top" aria-label="Back to top">
          <span class="nav__brand-mark">CA</span>
          <span class="nav__brand-name">${l.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul class="nav__links" id="nav-links">${t}</ul>
        </nav>
        <button class="nav__toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `}function y(){const t=document.getElementById("nav-toggle"),e=document.getElementById("nav-links"),a=document.getElementById("nav");t==null||t.addEventListener("click",()=>{const o=(e==null?void 0:e.classList.toggle("is-open"))??!1;t.setAttribute("aria-expanded",String(o))}),e==null||e.addEventListener("click",o=>{o.target instanceof HTMLElement&&o.target.matches(".nav__link")&&(e.classList.remove("is-open"),t==null||t.setAttribute("aria-expanded","false"))}),window.addEventListener("scroll",()=>{a==null||a.classList.toggle("is-scrolled",window.scrollY>24)},{passive:!0});const r=Array.from(document.querySelectorAll(".nav__link")),i=m.map(o=>document.getElementById(o.id)).filter(o=>o!==null);if("IntersectionObserver"in window){const o=new IntersectionObserver(n=>{n.forEach(c=>{if(c.isIntersecting){const d=c.target.id;r.forEach(p=>p.classList.toggle("is-active",p.dataset.nav===d))}})},{rootMargin:"-45% 0px -50% 0px"});i.forEach(n=>o.observe(n))}}function s(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function b(){const t=l.socials.map(e=>`
      <a class="icon-btn" href="${e.href}" target="_blank" rel="noopener noreferrer" aria-label="${e.label}">
        ${e.icon}
      </a>`).join("");return`
    <section class="hero" id="top">
      <div class="hero__grid">
        <div class="hero__text reveal">
          <p class="hero__eyebrow">Hi, I'm</p>
          <h1 class="hero__name">${l.name}</h1>
          <h2 class="hero__roles">
            <span class="hero__roles-static">A</span>
            <span class="hero__roles-typed" id="typed-role" aria-live="polite"></span>
            <span class="hero__caret" aria-hidden="true"></span>
          </h2>
          <p class="hero__tagline">${s(l.tagline)}</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="#projects">View my work</a>
            <a class="btn btn--ghost" href="${l.resumeUrl}" target="_blank" rel="noopener">
              Résumé
            </a>
          </div>
          <div class="hero__socials">${t}</div>
        </div>

        <div class="hero__media reveal">
          <div class="hero__photo-wrap">
            <img
              class="hero__photo"
              src="${l.photo}"
              alt="Portrait of ${l.name}"
              loading="eager"
              decoding="async"
            />
            <span class="hero__ring" aria-hidden="true"></span>
          </div>
          <div class="hero__location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            ${s(l.location)}
          </div>
        </div>
      </div>
      <a class="hero__scroll" href="#about" aria-label="Scroll to about">
        <span></span>
      </a>
    </section>
  `}function $(){const t=document.getElementById("typed-role");if(!t)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){t.textContent=l.roles[0]??"";return}const a=l.roles;let r=0,i=0,o=!1;const n=()=>{const c=a[r]??"";i+=o?-1:1,t.textContent=c.slice(0,i);let d=o?45:90;!o&&i===c.length?(d=1600,o=!0):o&&i===0&&(o=!1,r=(r+1)%a.length,d=400),window.setTimeout(n,d)};n()}const w=[{value:"8.6",label:"GPA / 10 at Insper"},{value:"10+",label:"Shipped projects"},{value:"5",label:"Programming languages"},{value:"32",label:"ACT — 97th percentile"}];function k(){const t=w.map(e=>`
      <div class="stat reveal">
        <span class="stat__value">${e.value}</span>
        <span class="stat__label">${e.label}</span>
      </div>`).join("");return`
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
            <span>📍 ${l.location}</span>
            <span>🎓 Insper · CS '28</span>
            <span>🔬 UIUC Summer Research '26</span>
          </div>
        </div>

        <div class="about__stats">
          ${t}
        </div>
      </div>
    </section>
  `}const S=[{institution:"Insper",credential:"B.S. in Computer Science",period:"2025 — 2028",location:"São Paulo, Brazil",highlight:"GPA 8.6 / 10",logo:"/img/insper.png"},{institution:"Colégio Bernoulli",credential:"High School Diploma",period:"2023",location:"Salvador, Brazil",highlight:"ACT 32 Composite — 97th percentile nationally",logo:"/img/bernoulli.png"}],I=[{role:"Institutional Core Member",organization:"Insper Fintech League",period:"2025",location:"São Paulo, Brazil",summary:"Student-led organization focused on the fintech ecosystem — learning, networking, and hands-on projects with industry partners.",bullets:["Organized events and meetings hosting industry professionals and CEOs, including Paulo Marcelo (CEO, Solutis), Rafael Cavalcante, and Jack Cavalcante.","Developed a BNPL (Buy Now, Pay Later) project in partnership with QI Tech.","Conducted market analysis and strategy work for Flash — competitor mapping and product benchmarking."],photo:{src:"/img/fintech_qitech.png",caption:"Presenting the QI Tech BNPL project with the Insper Fintech League team"}}],j=[{title:"Summer Research — Education Systems",institution:"University of Illinois",period:"Summer 2026",location:"Illinois, USA",bullets:["Studied and simulated Shor's algorithm, with research into quantum computing and the Quantum Fourier Transform (QFT).","Implemented AI-based methods to improve the efficiency of Shor's algorithm."],repo:"https://github.com/carolinaoamorim/QuantumFactoring",photos:[{src:"/img/UIUC_me.JPG",caption:"On the University of Illinois Urbana-Champaign campus"},{src:"/img/UIUC-group.JPG",caption:"With the summer research cohort and faculty at UIUC"}]}],A='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3.01-.4c1.02 0 2.05.13 3.01.4 2.29-1.53 3.3-1.21 3.3-1.21.66 1.66.25 2.88.12 3.18.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.21.68.83.56A12.01 12.01 0 0 0 24 12.29C24 5.78 18.63.5 12 .5Z"/></svg>';function C(){const t=I.map(a=>`
      <article class="tl-card reveal">
        <div class="tl-card__head">
          <h3 class="tl-card__role">${s(a.role)}</h3>
          <span class="tl-card__period">${s(a.period)}</span>
        </div>
        <p class="tl-card__org">${s(a.organization)} · ${s(a.location)}</p>
        <p class="tl-card__summary">${s(a.summary)}</p>
        <ul class="tl-card__bullets">
          ${a.bullets.map(r=>`<li>${s(r)}</li>`).join("")}
        </ul>
        ${a.photo?`<figure class="tl-card__media">
                 <img src="${a.photo.src}" alt="${s(a.photo.caption??a.organization)}" loading="lazy" decoding="async" />
                 ${a.photo.caption?`<figcaption>${s(a.photo.caption)}</figcaption>`:""}
               </figure>`:""}
      </article>`).join(""),e=S.map(a=>`
      <article class="edu-card reveal">
        ${a.logo?`<div class="edu-card__logo"><img src="${a.logo}" alt="${s(a.institution)} logo" loading="lazy" /></div>`:""}
        <div class="edu-card__body">
          <h3 class="edu-card__inst">${s(a.institution)}</h3>
          <p class="edu-card__cred">${s(a.credential)}</p>
          <p class="edu-card__meta">${s(a.period)} · ${s(a.location)}</p>
          ${a.highlight?`<span class="badge">${s(a.highlight)}</span>`:""}
        </div>
      </article>`).join("");return`
    <section class="section" id="experience">
      <div class="section__head reveal">
        <span class="section__index">02</span>
        <h2 class="section__title">Experience &amp; Education</h2>
      </div>

      <div class="exp__layout">
        <div class="exp__col">
          <h3 class="exp__subhead reveal">Professional</h3>
          ${t}
        </div>
        <div class="exp__col">
          <h3 class="exp__subhead reveal">Education</h3>
          <div class="edu__list">${e}</div>
        </div>
      </div>
    </section>
  `}function P(){return`
    <section class="section" id="research">
      <div class="section__head reveal">
        <span class="section__index">03</span>
        <h2 class="section__title">Research</h2>
      </div>
      <div class="research__grid">${j.map(e=>`
      <article class="research-card reveal">
        <div class="research-card__glow" aria-hidden="true"></div>
        <span class="research-card__tag">Research</span>
        <h3 class="research-card__title">${s(e.title)}</h3>
        <p class="research-card__inst">${s(e.institution)} · ${s(e.location)}</p>
        <span class="research-card__period">${s(e.period)}</span>
        <ul class="research-card__bullets">
          ${e.bullets.map(a=>`<li>${s(a)}</li>`).join("")}
        </ul>
        ${e.repo?`<a class="link-pill" href="${e.repo}" target="_blank" rel="noopener noreferrer">${A}<span>Explore the code</span></a>`:""}
        ${e.photos&&e.photos.length?`<div class="research-card__gallery">
                 ${e.photos.map(a=>`<figure class="research-card__shot">
                       <img src="${a.src}" alt="${s(a.caption??e.institution)}" loading="lazy" decoding="async" />
                       ${a.caption?`<figcaption>${s(a.caption)}</figcaption>`:""}
                     </figure>`).join("")}
               </div>`:""}
      </article>`).join("")}</div>
    </section>
  `}const x=[{name:"QuantumFactoring",year:"2026",category:"Research",description:"Simulating quantum factoring in Qiskit — from Shor's algorithm and the Quantum Fourier Transform to Regev's 2023 multidimensional improvement.",tags:["Python","Qiskit","Quantum Computing","QFT"],repo:"https://github.com/carolinaoamorim/QuantumFactoring",featured:!0},{name:"Diet Optimization via Matrix Analysis",year:"2026",category:"Data & AI",description:"A linear-algebra approach to nutritional assessment. Inspired by the Stigler Diet problem, using matrix analysis to compare diets and identify low-cost options with high nutritional value.",tags:["Python","NumPy","Linear Algebra"],repo:"https://github.com/carolinaoamorim/StiglerDiet",featured:!0},{name:"Fashion Trend Analysis",year:"2026",category:"Data & AI",description:"Analyzed a 2018–2022 fashion dataset to surface trends from units sold, ratings, and wishlist counts. Transformed raw CSV into a logical knowledge base for queries on purchasing patterns by product type, print, and season.",tags:["Python","Prolog","Data Analysis"],repo:"https://github.com/carolinaoamorim/FashionTrendData",featured:!0},{name:"Student Portfolio System",year:"2026",category:"Web & Apps",description:"Social project: a portfolio platform for Gonzaguinha, a public state school serving the Heliópolis community in São Paulo.",tags:["Java"],repo:"https://github.com/carolinaoamorim/SistemaProjetos",featured:!0},{name:"Movely",year:"2026",category:"Web & Apps",description:"A gamified fitness-tracking platform that turns movement goals into a game to keep users motivated.",tags:["Java","TypeScript"],repo:"https://github.com/carolinaoamorim/app_corrida"},{name:"mini-spotify",year:"2025",category:"Web & Apps",description:"A music-library application exploring core streaming concepts — playlists, catalogs, and playback modeling.",tags:["Java"],repo:"https://github.com/carolinaoamorim/mini-spotify"},{name:"Sales Management System",year:"2025",category:"Web & Apps",description:"A marketplace-style sales application handling products, orders, and transactions.",tags:["Java"],repo:"https://github.com/carolinaoamorim/sales_javaproject"},{name:"Habit Tracker",year:"2025",category:"Web & Apps",description:"An iOS habit-tracking app built to explore native mobile development with Swift.",tags:["Swift","iOS"],repo:"https://github.com/carolinaoamorim/habittracker_swiftproject"},{name:"Sono 360 — Sleep Platform",year:"2025",category:"Web & Apps",description:"A web platform around sleep tracking and wellbeing, built to learn full-stack development with Django.",tags:["Python","Django","HTML","CSS"]},{name:"'O Quebra Nozes' (The Nutcracker)",year:"2025",category:"Games",description:"A retro-style 2D game with 5 levels, built with Pygame in collaboration with Emily Britto. Includes a companion HTML/CSS showcase site.",tags:["Python","Pygame"],live:"https://insper-classroom.github.io/projeto-pygame-site-time-rosa-carolina-e-emily/"},{name:"Rocket Game",year:"2025",category:"Games",description:"A Pygame study project: a rocket that moves and shoots at meteors falling down the screen.",tags:["Python","Pygame"]}],L=["All","Research","Data & AI","Web & Apps","Games"],E='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.21.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3.01-.4c1.02 0 2.05.13 3.01.4 2.29-1.53 3.3-1.21 3.3-1.21.66 1.66.25 2.88.12 3.18.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.21.68.83.56A12.01 12.01 0 0 0 24 12.29C24 5.78 18.63.5 12 .5Z"/></svg>',B='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';function M(t){const e=t.tags.map(i=>`<span class="chip">${s(i)}</span>`).join(""),a=t.repo?`<a class="proj-card__link" href="${t.repo}" target="_blank" rel="noopener noreferrer" aria-label="${s(t.name)} on GitHub">${E}<span>Code</span></a>`:"",r=t.live?`<a class="proj-card__link" href="${t.live}" target="_blank" rel="noopener noreferrer" aria-label="${s(t.name)} live demo">${B}<span>Live</span></a>`:"";return`
    <article class="proj-card reveal${t.featured?" proj-card--featured":""}" data-category="${s(t.category)}">
      <div class="proj-card__top">
        <span class="proj-card__cat">${s(t.category)}</span>
        <span class="proj-card__year">${s(t.year)}</span>
      </div>
      <h3 class="proj-card__name">${s(t.name)}</h3>
      <p class="proj-card__desc">${s(t.description)}</p>
      <div class="proj-card__tags">${e}</div>
      <div class="proj-card__links">
        ${a}${r}
        ${!t.repo&&!t.live?'<span class="proj-card__muted">Private / coursework</span>':""}
      </div>
    </article>
  `}function T(){const t=L.map((a,r)=>`<button class="filter${r===0?" is-active":""}" data-filter="${s(a)}">${s(a)}</button>`).join(""),e=x.map(M).join("");return`
    <section class="section" id="projects">
      <div class="section__head reveal">
        <span class="section__index">04</span>
        <h2 class="section__title">Projects</h2>
        <p class="section__lede">A selection of what I've built — most are open source on GitHub.</p>
      </div>
      <div class="filters reveal" id="project-filters">${t}</div>
      <div class="proj-grid" id="project-grid">${e}</div>
    </section>
  `}function F(){const t=document.getElementById("project-filters"),e=document.getElementById("project-grid");if(!t||!e)return;const a=Array.from(e.querySelectorAll(".proj-card"));t.addEventListener("click",r=>{const i=r.target;if(!(i instanceof HTMLElement)||!i.dataset.filter)return;t.querySelectorAll(".filter").forEach(n=>n.classList.remove("is-active")),i.classList.add("is-active");const o=i.dataset.filter;a.forEach(n=>{const c=o==="All"||n.dataset.category===o;n.classList.toggle("is-hidden",!c)})})}const Q=[{title:"Languages",items:["Python","Java","TypeScript","Prolog","SQL","Swift"]},{title:"Web & Frameworks",items:["React.js","Django","Flask","Vite","HTML","CSS"]},{title:"Data & Science",items:["NumPy","pandas","Matplotlib","Seaborn","Linear Algebra","ML Fundamentals"]},{title:"Databases & Tools",items:["MySQL","SQLite","MongoDB","Git","Qiskit","Pygame"]},{title:"Focus Areas",items:["Quantum Computing","Shor's Algorithm","QFT","Data Science","Game Dev"]}],D=[{language:"Portuguese",level:"Native",proficiency:100},{language:"English",level:"Fluent · Duolingo 135",proficiency:92},{language:"German",level:"Beginner",proficiency:30}];function O(){const t=Q.map(a=>`
      <div class="skill-group reveal">
        <h3 class="skill-group__title">${s(a.title)}</h3>
        <div class="skill-group__items">
          ${a.items.map(r=>`<span class="chip chip--lg">${s(r)}</span>`).join("")}
        </div>
      </div>`).join(""),e=D.map(a=>`
      <div class="lang reveal">
        <div class="lang__head">
          <span class="lang__name">${s(a.language)}</span>
          <span class="lang__level">${s(a.level)}</span>
        </div>
        <div class="lang__bar">
          <span class="lang__fill" style="--pct:${a.proficiency}%"></span>
        </div>
      </div>`).join("");return`
    <section class="section" id="skills">
      <div class="section__head reveal">
        <span class="section__index">05</span>
        <h2 class="section__title">Skills &amp; Languages</h2>
      </div>
      <div class="skills__layout">
        <div class="skills__tech">${t}</div>
        <div class="skills__langs">
          <h3 class="skill-group__title reveal">Spoken languages</h3>
          ${e}
        </div>
      </div>
    </section>
  `}function R(){const t=l.socials.map(e=>`
      <a class="contact__social" href="${e.href}" target="_blank" rel="noopener noreferrer">
        <span class="contact__social-icon">${e.icon}</span>
        <span>${e.label}</span>
      </a>`).join("");return`
    <section class="section section--contact" id="contact">
      <div class="contact reveal">
        <span class="section__index">06</span>
        <h2 class="contact__title">Let's build something</h2>
        <p class="contact__lede">
          I'm open to internships, research collaborations, and interesting problems.
          The fastest way to reach me is email — I read everything.
        </p>
        <a class="btn btn--primary btn--lg" href="mailto:${l.email}">${s(l.email)}</a>
        <div class="contact__socials">${t}</div>
      </div>
    </section>
  `}function G(){return`
    <footer class="footer">
      <p>© <span id="year"></span> ${s(l.fullName)}. Built with TypeScript &amp; Vite.</p>
      <a href="#top" class="footer__top">Back to top ↑</a>
    </footer>
  `}function H(t=document){const e=Array.from(t.querySelectorAll(".reveal"));if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window)){e.forEach(i=>i.classList.add("is-visible"));return}const r=new IntersectionObserver((i,o)=>{i.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),o.unobserve(n.target))})},{threshold:.12,rootMargin:"0px 0px -8% 0px"});e.forEach(i=>r.observe(i))}const h=document.querySelector("#app");if(!h)throw new Error("#app mount point not found");h.innerHTML=[f(),'<main id="main">',b(),k(),C(),P(),T(),O(),R(),"</main>",G()].join("");y();$();F();H();const u=document.getElementById("year");u&&(u.textContent=String(new Date().getFullYear()));
