# Portfolio Plan — A S M Mahmudul Hasan

## 1. Design direction (inspired by lwhh.org)

lwhh.org uses a **neo-brutalist** look. Elements to borrow:

- Huge, heavy, uppercase display headline with one word in red ("LEARN **THINGS** THAT MATTER.")
- Black / off-white / signal red palette; red half-panel in hero
- Thick black borders + hard offset shadows (no blur) on cards and buttons
- Slightly rotated "sticker" tech chips scattered in hero
- Numbered feature blocks (1, 2, 3), bold stat counters
- Big red CTA band before footer

Adapted for a personal brand (not a copy):

- Hero: "BUILD **SYSTEMS** THAT SCALE." + name + title, red panel with tech stickers
  (Java, Spring Boot, AWS, Amazon Connect, Lex, Lambda, DynamoDB, Docker, Next.js, PostgreSQL, Redis...)
- Stat badges: 4+ yrs experience, 2x AWS certified, 5+ projects shipped
- Light theme default, optional dark toggle

## 2. Content (from LinkedIn)

**Headline:** Software Developer @ VoiceCradle | Backend & Cloud Engineer | Java, Spring Boot, AWS | Amazon Connect, IVR & AI Voice Automation | AWS Certified Solutions Architect. Dhaka, Bangladesh.

**Experience (timeline)**
1. Software Developer — VoiceCradle, LLC (Remote, CA, US) — Feb 2023–Present
2. Junior Software Developer — USAHomeBid (Remote, NV, US) — Jun 2022–Feb 2023
3. Web Developer Intern — Skill Based IT (SBIT) — Dec 2021–Mar 2022
4. Android Developer (part-time) — Universal Technology Corporation — Sep–Dec 2021

**Projects (cards)**
- Charabodol (চারাবদল) — plant swap marketplace — Spring Boot 4, Next.js, PostgreSQL, Redis, MinIO, WebSocket, GitLab CI — live
- USAHomeBids — real-estate bidding platform — Spring Boot, OpenSearch, Quartz, AWS, 2FA — live
- Fitrack — finance tracker (Android + Spring Boot, JWT, AI forecasting)
- Eco Smart Home — ESP8266 + Blynk IoT, solar
- DSMS — Java Swing desktop store management

**Certifications:** AWS Solutions Architect – Associate (2026), AWS Cloud Practitioner (2026), Amazon Connect Specialist (2023), Data Analytics Python (BUBT TAFE, 2026), Android Development (UTC, 2021), AI conference participant (Jadara Univ, 2026)

**Education:** BSc CSE — BUBT (2022–2026); Diploma in Computer Technology — Feni Polytechnic (2017–2021)

## 3. Site structure (single page + anchors)

1. Navbar (monogram logo, links, "Hire me" red button)
2. Hero + tech stickers + stats
3. About (bio + photo)
4. Skills: Backend / Cloud & AWS / Contact Center & AI / Frontend / DevOps / Mobile & IoT
5. Experience timeline
6. Featured projects (brutalist cards, tags, live/GitHub links)
7. Certifications
8. Education
9. Red CTA "LET'S BUILD." + contact
10. Footer

Extras: SEO meta, Open Graph image, JSON-LD `Person`, sitemap, favicon, resume PDF, scroll-reveal honoring `prefers-reduced-motion`.

## 4. Tech stack

- **Astro** (static, zero JS by default) + **Tailwind CSS**
- Content in `src/data/*.ts` so updates need no layout edits
- Self-hosted fonts via @fontsource (heavy grotesk display + clean body)
- No backend; contact = mailto + socials (optional Formspree later)

## 5. Deployment (GitHub + GitHub Pages)

- Repo `<username>.github.io` gives root URL; other repo names serve at `/<repo>/` and need `base` in `astro.config.mjs`
- `.github/workflows/deploy.yml` with `withastro/action` + `actions/deploy-pages`, on push to `main`
- Settings → Pages → Source: **GitHub Actions**
- Optional custom domain via `public/CNAME` + DNS

## 6. Decisions (confirmed 2026-12-03)

- Repo: `<username>.github.io` (root URL, no `base` needed)
- Palette: red / black / off-white, LWHH-style
- Theme: light default + dark toggle (persisted in localStorage)
- Extras: resume PDF download only (no blog, no contact form, no project subpages)
- Tooling: Node 26, npm 11, git 2.56 present; `gh` CLI not installed, so the repo is created via github.com UI or `gh` is installed first

## 7. Build steps

1. Scaffold Astro + Tailwind in `D:\Portfolio`, `git init`
2. Design tokens + base components (Button, Card, Sticker, SectionTitle)
3. Data files from LinkedIn content
4. Sections, responsive mobile-first
5. SEO, OG image, favicon, resume
6. `npm run build && npm run preview`, Lighthouse check
7. Create GitHub repo, push, enable Pages, verify live URL
