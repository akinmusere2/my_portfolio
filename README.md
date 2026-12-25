# Akinmusere Ayomide — Creative Portfolio

A luxury editorial, motion-driven graphic design and brand identity portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, **Lenis**, and **Three.js**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Projects & Personal Info (Local JSON CMS)

All portfolio content lives in two clean JSON files — no need to edit components:

- **Personal details, bio, services, process, skills, software, testimonials, experience**: [`src/data/site.json`](./src/data/site.json)
  - Update `email`, `whatsapp`, `whatsappUrl`, `behanceUrl`, `linkedinUrl`, and `siteUrl` with your live production details.
- **Featured projects & case studies**: [`src/data/projects.json`](./src/data/projects.json)
  - Add a new object to the array to automatically generate:
    - Its gallery card and index row on `/`
    - Category filter counts
    - A dedicated static case study page at `/projects/<slug>`
    - Sitemap entry in `/sitemap.xml`
    - Command palette (`⌘K` / `Ctrl+K`) search result

## Images & Assets

Project visuals are stored in `public/images/`. Replace any `.jpg` or `.svg` file with your own exported Behance mockups or set full HTTPS Behance CDN URLs directly in `src/data/projects.json`.

## Contact Form Email Integration (Optional)

The `/api/contact` route validates submissions with Zod and includes honeypot spam protection. To deliver live emails in production on Vercel, set:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=your-real-email@domain.com
```

## Keyboard Shortcuts & Easter Eggs

- `⌘K` / `Ctrl+K` — Open Command Palette
- `D` — Toggle Editorial Light / Cinema Dark Mode
- `S` — Toggle tactile synthesized UI audio (off by default)
- `Q` — Surface a random design quote
- `1` – `6` — Jump smoothly across sections
- `?` — Show keyboard shortcuts overlay
- `↑ ↑ ↓ ↓ ← → ← → B A` — Unlock hidden Director Mode

## Deployment (Vercel)

Push this repository to GitHub and import it in [Vercel](https://vercel.com) — zero additional build configuration required.
