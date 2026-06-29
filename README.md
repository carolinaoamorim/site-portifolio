# Carolina Amorim — Portfolio

Personal portfolio built with **TypeScript** and **Vite**. A single-page, data-driven
site with an animated gradient + glassmorphism design.

🔗 **Live:** https://carolinaoamorim.github.io/site_portifolio/

## Tech

- **Vite** + **TypeScript** (strict mode), no UI framework — hand-rolled components
- Data-driven: all content lives in typed modules under [`src/data/`](src/data/)
- IntersectionObserver scroll reveals, type-on hero, project filtering, scroll-spy nav
- Responsive, accessible, and `prefers-reduced-motion` aware

## Project structure

```
src/
  data/          # typed content (profile, education, experience, projects, skills)
  components/    # render functions + behavior per section
  utils/         # dom helpers + scroll-reveal observer
  types.ts       # shared interfaces
  main.ts        # assembles the page and wires behavior
  style.css      # theme
public/img/      # images and assets
```

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + build to ./docs (served by GitHub Pages)
npm run preview  # preview the production build
```

## Deploy (GitHub Pages)

The build outputs to [`docs/`](docs/). In the repo's **Settings → Pages**, set the
source to **Deploy from a branch**, branch `main`, folder `/docs`. Push and you're live.

## Editing content

Update the typed files in [`src/data/`](src/data/) — the page re-renders from them.
To enable the résumé button, drop your PDF at `public/CarolinaAmorim_Resume.pdf`.
