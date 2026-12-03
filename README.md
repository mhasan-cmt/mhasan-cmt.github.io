# mhasan-cmt.github.io

Personal portfolio of **A S M Mahmudul Hasan**, Backend & Cloud Engineer.
Live at **https://mhasan-cmt.github.io**.

Built with [Astro](https://astro.build) in a neo-brutalist style. Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Edit content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): bio, skills, experience, projects, certifications, education.
Photo: `src/assets/profile.png`. Résumé: `public/Resume.pdf`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Deploy

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

See [PLAN.md](PLAN.md) for the original design plan.
