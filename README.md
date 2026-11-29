# Purna Sri Jayachandra — Portfolio

A production-ready personal portfolio for a **Full Stack Developer** (React · Next.js · Angular · Node.js · Express · PostgreSQL · MongoDB), built with Next.js 16, React 19 and TypeScript.

It ships an interactive WebGL hero, an architecture playground called **Inside the Stack**, case-study pages, a ⌘K command palette, dark and light themes, and a secure contact form. Every personal fact lives in typed config and content files, so you can update the site without touching UI components.

| Dark                                                 | Light                                                  |
| ---------------------------------------------------- | ------------------------------------------------------ |
| ![Hero — dark theme](docs/screenshots/hero-dark.png) | ![Hero — light theme](docs/screenshots/hero-light.png) |

![Inside the Stack — interactive architecture playground](docs/screenshots/inside-the-stack.png)

> **Content policy.** Everything shown about Jayachandra comes from his résumé. The site has no invented employers, titles, dates, metrics, testimonials or skill percentages. Lines marked `REVIEW:` in the content files are site copy written from the résumé, and should be reviewed and personalised before launch.

---

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Editing your content](#editing-your-content)
- [Contact form (EmailJS)](#contact-form-emailjs)
- [Project structure](#project-structure)
- [Quality, testing & CI](#quality-testing--ci)
- [Security](#security)
- [Performance & accessibility](#performance--accessibility)
- [Deployment](#deployment) — Vercel · Docker · AWS
- [Rollback](#rollback)

---

## Tech stack

| Area              | Choice                                                                                                          |
| ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Framework         | Next.js 16 (App Router, Turbopack, **Cache Components** + Partial Prefetching), React 19.3, TypeScript (strict) |
| Styling           | Tailwind CSS v4, shadcn/ui-style primitives on Radix (`radix-ui`), `tw-animate-css`                             |
| Motion            | Motion (Framer Motion), GSAP + ScrollTrigger, Lenis smooth scroll, React `<ViewTransition>` page transitions    |
| 3D                | Three.js, React Three Fiber, Drei                                                                               |
| Diagrams & charts | React Flow (`@xyflow/react`), Recharts                                                                          |
| Forms             | React Hook Form, Zod (shared client/server schema), EmailJS (server-side), optional Resend                      |
| Theming & icons   | `next-themes`, Lucide, Simple Icons                                                                             |
| Tooling           | ESLint (`eslint-config-next`), Prettier (+ Tailwind plugin), Playwright                                         |

Fonts: Geist (body), Space Grotesk (display) and JetBrains Mono (code/terminal). All are self-hosted with `next/font/local`, so builds work offline.

---

## Getting started

**Requirements:** Node.js **20.9+** (22 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local     # optional — only needed for the contact form
npm run dev                    # http://localhost:3000
```

| Script                            | What it does                                            |
| --------------------------------- | ------------------------------------------------------- |
| `npm run dev`                     | Development server                                      |
| `npm run build`                   | Production build                                        |
| `npm run start`                   | Serve the production build                              |
| `npm run lint`                    | ESLint                                                  |
| `npm run typecheck`               | Generate route types and run `tsc --noEmit`             |
| `npm run format` / `format:check` | Prettier                                                |
| `npm run test:e2e`                | Playwright end-to-end tests (run `npm run build` first) |

---

## Editing your content

You never need to edit UI components to change what the site says.

| What                                                                                            | Where                                                    |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Name, role, email, location, socials, résumé path, availability badge, portrait                 | `src/config/site.ts`                                     |
| Headline, roles, about text, experience, skills, metrics, milestones, certifications, education | `src/config/portfolio.ts`                                |
| Navigation                                                                                      | `src/config/navigation.ts`                               |
| Case studies (one file per project)                                                             | `src/content/projects/*.ts` (+ list order in `index.ts`) |
| Architecture playground scenarios                                                               | `src/content/architecture/scenarios.ts`                  |
| Résumé PDF                                                                                      | `public/resume/`                                         |

**Useful switches**

- **Availability badge.** Set `siteConfig.availability.show = true`, but only when it's true.
- **Portrait.** Add `public/images/portrait.jpg` and set `siteConfig.portrait = { src: "/images/portrait.jpg", alt: "…" }`. Until then, the profile card shows the monogram.
- **Metrics.** Set any `value` to `null` to hide it. `"auto-years"` is calculated from `profile.experienceStart`.
- **Continuous learning.** Add items to `learning` in `portfolio.ts`. The block stays hidden while the list is empty. Planned certifications are never shown as earned.
- **Case-study sections.** Every section is optional, and empty ones are hidden automatically. Fill in `approach`, `security`, `tradeoffs`, `lessons`, `outcome` and `future` with details you can vouch for.

**Adding a project:** copy one of the files in `src/content/projects/`, give it a unique `slug`, and add it to the array in `src/content/projects/index.ts`. Then pick an `illustration` (`horizon`, `authms`, `football`, `media`, `kido` or `gyde`), or add a new SVG in `src/components/projects/project-illustration.tsx`. Retired case studies (Movify, Portfolio 2026) are kept in `src/content/projects/archive/` and can be restored the same way.

---

## Contact form (EmailJS)

The form sends through **EmailJS**, using the same service and template as the previous portfolio. The difference is _where_ it's called from. The old site called EmailJS from the visitor's browser. This site calls EmailJS's REST API from its own server route, so the IDs and keys never reach the browser and every message passes the server-side checks below first.

**Setup**

1. In the EmailJS dashboard, open **Account → Security** and turn on **"Allow EmailJS API for non-browser applications"**. Without this, EmailJS rejects server requests (403), and the server log tells you so.
2. Put your IDs in `.env.local`, or in your host's environment settings:

   ```env
   EMAILJS_SERVICE_ID=service_xxxxxxx
   EMAILJS_TEMPLATE_ID=template_xxxxxxx
   EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxx
   # only if "Use Private Key" is enabled in Account → Security (recommended)
   EMAILJS_PRIVATE_KEY=xxxxxxxxxxxxxxxxx
   ```

3. Restart the server.

**Template variables.** The server sends the same variable names the old form used, so your existing template keeps working unchanged:

| Variable              | Value                                                          |
| --------------------- | -------------------------------------------------------------- |
| `{{contact_name}}`    | Sender's name                                                  |
| `{{contact_email}}`   | Sender's email                                                 |
| `{{contact_message}}` | `Subject: …` followed by the message                           |
| `{{contact_subject}}` | Subject on its own (optional)                                  |
| `{{reply_to}}`        | Sender's email, for the template's _Reply To_ field (optional) |

**Alternative: Resend.** If you'd rather send from your own domain, leave the EmailJS variables empty and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` instead. EmailJS is used whenever both are configured.

If no provider is configured, the form says it isn't set up and offers a working `mailto:` link instead. Nothing fails silently.

Email credentials are read only on the server (`src/lib/mailer.ts`). The route (`src/app/api/contact/route.ts`):

- checks that the request comes from the same origin
- caps the request body size
- rate-limits each IP to 5 messages per 10 minutes
- re-validates every field with the shared Zod schema
- silently drops bots, detected by a honeypot field and fill time

On success, the paper-plane icon from the old site takes off.

The rate limiter keeps its counts in memory on each server instance. If you run several instances, swap it for a shared store such as Redis or Upstash.

---

## Project structure

```
src/
  app/                      # routes (App Router)
    page.tsx                # home — all sections
    about/ experience/ architecture/ contact/
    projects/ projects/[slug]/      # case studies (+ dynamic OG images)
    api/contact/ api/health/
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg not-found.tsx
  components/
    ui/            # button, dialog, dropdown, tooltip, inputs, icons, monogram
    layout/        # header, command palette, footer, theme toggle, smooth scroll…
    sections/      # hero, about, experience, skills, projects, architecture…
    animations/    # reveal, text reveal, magnetic, tilt, counter, backgrounds…
    three/         # R3F stack scene + SVG fallback
    architecture/  # React Flow playground
    projects/ contact/ charts/ terminal/
  config/          # site.ts · portfolio.ts · navigation.ts
  content/         # projects/*.ts · architecture/*.ts
  hooks/ lib/ types/
  proxy.ts         # real 404s for unknown project slugs
public/resume/     # résumé PDF
tests/             # Playwright specs
```

---

## Quality, testing & CI

```bash
npm run lint && npm run typecheck && npm run build
npx playwright install chromium   # first time only
npm run test:e2e
```

The Playwright suite has 20 tests on desktop and mobile. It covers:

- hero rendering, with no console errors
- section navigation
- downloading the résumé
- the simulated terminal
- reduced-motion visibility
- theme persistence
- the ⌘K palette
- project search and filtering
- every case study page
- real 404s
- the architecture simulation
- security headers
- contact API validation, honeypot and origin checks
- SEO endpoints
- the mobile menu
- horizontal overflow on five pages

To run the tests against a Chromium you already have installed, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

`.github/workflows/ci.yml` runs on every push and pull request:

- **Quality:** format check, lint, type check, production build and Playwright tests. The report is uploaded if anything fails.
- **Audit:** `npm audit --omit=dev --audit-level=high`.
- **Container:** builds the Docker image and scans it with Trivy, failing on fixable HIGH or CRITICAL issues.

---

## Security

- **Headers** (`next.config.ts`):
  - Content-Security-Policy, with no third-party origins
  - `frame-ancestors 'none'`
  - HSTS in production
  - `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP
  - `X-Powered-By` removed
- **CSP trade-off.** The policy allows `'unsafe-inline'` for scripts instead of using nonces. This keeps every page statically prerendered and CDN-cacheable, which nonces would prevent. No external scripts are loaded.
- **Secrets.** Only `NEXT_PUBLIC_SITE_URL` is public. Everything else is read on the server.
- **No tracking.** No analytics or third-party embeds.
- **Simulated features.** The terminal and the architecture simulations are clearly labelled simulations. They never run commands or contact real systems.

---

## Performance & accessibility

- **Server Components by default.** JavaScript ships only for the interactive pieces: the 3D scene, playground, forms, palette and filters.
- **Hero.** The entrance animation is pure CSS, so the headline paints before hydration.
- **3D scene.** It loads when the browser is idle and pauses when off-screen or when the tab is hidden. It falls back to a server-rendered SVG on devices with reduced motion, low memory or few CPU cores, on Save-Data connections, on small screens, or when WebGL isn't available.
- **Lazy loading.** React Flow loads only when the playground is about to scroll into view. Repeated technology logos share one SVG sprite.
- **Fonts.** Self-hosted, using `display: swap`.
- **Reduced motion.** `prefers-reduced-motion` turns off Lenis, the parallax and tilt effects, packet animations and the CSS animations.
- **Keyboard and screen readers.** The site has a skip link, visible focus states, labelled forms with `aria-invalid` and `aria-describedby`, and a keyboard-operable palette, menus and tabs. It uses semantic landmarks, JSON-LD for Person, WebSite, CreativeWork and BreadcrumbList, and dynamic Open Graph images.

The targets are Lighthouse 95+ for accessibility, best practices and SEO, LCP under 2.5 s, CLS under 0.1 and INP under 200 ms. These are **goals**, not measured results. Measure them on your own deployment.

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub, then import it on [vercel.com](https://vercel.com).
2. Add the environment variables from `.env.example`, with `NEXT_PUBLIC_SITE_URL` set to your domain.
3. Deploy. Every push to `main` deploys to production, and every pull request gets a preview URL.

### Docker

```bash
docker build -t portfolio --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.com .
docker run -p 3000:3000 --env-file .env portfolio
# or
docker compose up -d --build
```

The image:

- is built in several stages and runs the Next.js `standalone` output
- runs as a non-root user on `node:22-alpine`
- has a health check on `/api/health`

In `docker-compose.yml` the container runs read-only, with all Linux capabilities dropped and `no-new-privileges` set.

### AWS (optional)

**Option A: AWS Amplify Hosting.** Amplify supports Next.js server features with no servers to manage. Connect the GitHub repo, set the environment variables, and keep the default `npm run build`.

**Option B: EC2 + CloudFront + HTTPS (container).**

1. Launch a small EC2 instance (Amazon Linux 2023 or Ubuntu) and install Docker.
2. Build the image in CI and push it to Amazon ECR, or build it on the instance. Run it with `docker compose up -d`.
3. Point a CloudFront distribution at the instance as its origin, either directly or through an Application Load Balancer:
   - Viewer protocol: _Redirect HTTP to HTTPS_, using an ACM certificate (in `us-east-1`) for your domain.
   - Cache `/_next/static/*` with a long TTL. For everything else, forward to the origin and respect origin cache headers.
4. Lock down network access:
   - The instance security group accepts traffic only from CloudFront (managed prefix list) or the ALB.
   - Don't open SSH to the world. Use SSM Session Manager.
5. Create a Route 53 alias record from your domain to the distribution.

Keep secrets in SSM Parameter Store or Secrets Manager and inject them into the container. Never bake them into the image.

---

## Rollback

| Platform         | How to roll back                                                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vercel**       | Deployments → choose the last good deployment → **Promote to Production**. This is instant and needs no rebuild.                                                                                  |
| **Docker / EC2** | Tag every image you release (`portfolio:<git-sha>`). To roll back, run `docker compose down`, point `image:` at the previous tag, then run `docker compose up -d`. Keep the last few tags in ECR. |
| **Amplify**      | Hosting → Deployments → redeploy a previous build.                                                                                                                                                |
| **Code**         | `git revert <bad-commit>` and push. CI rebuilds and redeploys.                                                                                                                                    |

---

## Before you launch: checklist

- [ ] Read every `REVIEW:` line in `src/config/portfolio.ts` and `src/content/projects/*` and put it in your own words.
- [ ] Confirm the location, title and dates in `src/config/site.ts` and `portfolio.ts`.
- [ ] Add a portrait (optional) and replace the résumé PDF if you've updated it.
- [ ] Turn on "Allow EmailJS API for non-browser applications" in EmailJS and set the `EMAILJS_*` variables on your host, or leave the form in its clearly labelled `mailto` fallback.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain.
