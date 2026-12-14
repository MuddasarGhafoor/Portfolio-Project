<div align="center">

<img src="https://portfolio-project-nu-sage.vercel.app/icon" alt="Portfolio Project logo" width="80" />

# Portfolio Project

A fast, fully static developer portfolio built with Next.js 16, React 19 and Tailwind CSS 4. All the content lives in one JSON file, and light/dark theme, project case studies and SEO are built in.

[![Live Demo](https://img.shields.io/badge/Live_Demo-portfolio--project--nu--sage.vercel.app-8b7cff?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-project-nu-sage.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-8b7cff)](LICENSE)

</div>

| Dark theme | Light theme |
| :---: | :---: |
| ![Home page in the dark theme](docs/screenshot-dark.png) | ![Home page in the light theme](docs/screenshot-light.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Demo notice](#demo-notice)
- [License](#license)

## About

**Portfolio Project** is a ready-to-use portfolio for developers and designers. Every page is pre-rendered at build time, so it needs no server, database or environment variables. To make it yours, replace the content in a single JSON file and the images in `public/images/`, then deploy.

## Features

| Page | What it shows |
| --- | --- |
| **Home** | Hero with rotating roles, two call-to-action buttons, social links and a profile image · stats · featured and recent projects · services · testimonials · call to action |
| **About** | Headline and bio · focus areas · achievements · experience and education timeline |
| **Projects** | Project grid with category filters and a count per category |
| **Project case study** | Overview, challenge and solution · results metrics · tech stack · image gallery · optional YouTube video · live demo and GitHub buttons |
| **Contact** | Email, phone, location and response time · "Email me" button · social links · FAQ |
| **404** | A custom "Page not found" page |

### Highlights

- **Fully static**: every page, including each project case study, is generated at build time.
- **All content in one file**: [`src/lib/data.json`](src/lib/data.json) is type-checked against [`src/types/index.ts`](src/types/index.ts), so a missing or misspelled field fails the build with an error that names it.
- **Light and dark theme**: follows the visitor's system setting, remembers their choice and doesn't flash the wrong theme on load.
- **SEO ready**: per-page titles, descriptions and canonical URLs · favicon and social card image generated from the name in `data.json` · `sitemap.xml` · `robots.txt` · `Person` structured data (JSON-LD).
- **Responsive and accessible**: mobile menu, keyboard navigation, skip link, screen-reader announcements for the project filter, and reduced-motion support.
- **Fast by default**: images are served as AVIF or WebP through `next/image`, and the full JSON content never ships to the browser.
- **Security headers** on every response, with the `X-Powered-By` header turned off.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, static generation, Turbopack in development) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com/), [React Icons](https://react-icons.github.io/react-icons/), Geist font |
| Language | TypeScript |
| Content | One JSON file, typed with TypeScript |
| Hosting | [Vercel](https://vercel.com/) |

## Project structure

```text
src/
├── app/
│   ├── (site)/              # Home, about, projects, project case study and contact pages
│   ├── layout.tsx           # Root layout, fonts, metadata and theme script
│   ├── icon.tsx             # Favicon generated from the name in data.json
│   ├── opengraph-image.tsx  # Social card image
│   ├── sitemap.ts           # sitemap.xml
│   ├── robots.ts            # robots.txt
│   ├── not-found.tsx        # 404 page
│   └── globals.css          # Tailwind theme and global styles
├── components/site/         # UI components (hero, navbar, project cards, timeline, FAQ...)
├── lib/
│   ├── data.json            # All site content
│   ├── site.ts              # Content helpers and page metadata
│   └── theme.ts             # Light/dark theme setup
└── types/index.ts           # Content types
public/images/               # Profile and project images
docs/                        # README screenshots
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later
- [pnpm](https://pnpm.io/) (npm or yarn also work)

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/Portfolio-Project.git
cd Portfolio-Project
pnpm install
```

### 2. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed for local development.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server (Turbopack) |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |

## Editing content

All text lives in **[`src/lib/data.json`](src/lib/data.json)**. Edit it, save, and the dev server reloads.

| Section | What it controls |
| --- | --- |
| `hero` | Name, rotating roles, intro, the two buttons and the profile image |
| `socialLinks` | Social icons. The `name` picks the icon: GitHub, LinkedIn, X, Instagram, Facebook, YouTube, Dribbble, Behance, Medium, Discord, Stack Overflow (anything else shows a globe) |
| `about` | About page: eyebrow (`title`), headline (`subtitle`), paragraphs, focus areas and achievements |
| `stats` | Number tiles |
| `services` | Services on the home page. `featured: true` highlights a service and lists it first |
| `testimonials` | Client quotes |
| `journey` | Experience and education timeline |
| `contact` | Email, phone, location and response time on the contact page. The "Email me" button uses `email` |
| `faqs` | Questions on the contact page |
| `footer` | Brand name, tagline and site description (also used for SEO), plus the copyright line |
| `projects` | Project cards and the case study pages |

### Adding a project

Copy an entry in `projects` and change it:

- `slug`: the page URL (`/projects/<slug>`). Use lowercase letters, numbers and dashes, and keep it unique.
- `order`: position in lists, lowest first. The lowest is the featured project on the home page.
- `id`: any unique number.
- `category`: used by the filters on the projects page.
- `image`: the cover image. `images`: the gallery.
- `video` (optional): a YouTube link, embedded on the project page.
- `githubUrl`, `demoUrl` (optional): buttons on the project page.

### Images

Put images in `public/images/` and reference them as `/images/...`. Recommended shapes:

- Project covers: 16:10
- Gallery images: 4:3
- Profile photo: 4:5

To use images hosted on another site, allow its host in `images.remotePatterns` in [`next.config.ts`](next.config.ts).

## Deployment

The live version runs on Vercel, but any host that runs Next.js works:

1. Import the repository into [Vercel](https://vercel.com/new). No extra configuration is needed.
2. Deploy.

Canonical URLs, the sitemap and social cards use the site's public address. Vercel provides it automatically; on another host, or to use a different domain, set a `NEXT_PUBLIC_SITE_URL` environment variable (for example `https://your-domain.com`).

To update the live site, edit the content or images, then commit and push. Vercel rebuilds the site automatically.

## Demo notice

The name, projects, testimonials and contact details on the site are dummy content (the "Alex Morgan" persona) for demonstration. Replace them in `src/lib/data.json` before using the site as your own portfolio. An info button in the bottom right corner of the site tells visitors the same; once everything is real, remove `<DemoNotice />` from [`src/app/(site)/layout.tsx`](<src/app/(site)/layout.tsx>).

## License

Released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://portfolio-project-nu-sage.vercel.app/)

</div>
