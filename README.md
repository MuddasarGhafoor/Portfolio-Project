# Portfolio Project

A fast, minimal developer portfolio built with Next.js 16, React 19 and Tailwind CSS 4. Every page is static and all the content lives in a single JSON file. Light/dark theme and SEO are built in.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img alt="Portfolio home page with the hero section, profile image and stats" src="docs/screenshot-light.png">
</picture>

## Features

- **Fully static.** Every page is pre-rendered at build time, so no server, database or environment variables are needed.
- **All content in one file.** Edit `src/lib/data.json`. It's type-checked, so a mistake fails the build with an error that names the field.
- **Light and dark theme.** Follows the visitor's system setting, remembers their choice and doesn't flash on load.
- **SEO ready.** Per-page metadata, a generated social card and favicon, a sitemap, robots.txt and structured data.
- **Responsive and accessible.** Mobile menu, keyboard navigation, skip link and reduced-motion support.
- **Pages:** home, about, a project list with category filters, project case studies (gallery and optional video), and contact with an FAQ.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · React Icons

## Getting started

Requires Node.js 20.9 or later and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
```

## Make it yours

1. Replace the dummy content in `src/lib/data.json` with your name, bio, projects and links.
2. Replace the placeholder images in `public/images/`.
3. Set `NEXT_PUBLIC_SITE_URL` to your domain when you deploy.
4. Deploy (see [Deploying](#deploying)).

## Editing content

All text lives in **`src/lib/data.json`**. Edit it, save, and the dev server reloads.

| Section        | What it controls                                                                 |
| -------------- | -------------------------------------------------------------------------------- |
| `hero`         | Name, rotating roles, intro, the two buttons and the profile image               |
| `socialLinks`  | Social icons. The `name` picks the icon: GitHub, LinkedIn, X, Instagram, Facebook, YouTube, Dribbble, Behance, Medium, Discord, Stack Overflow (anything else shows a globe) |
| `about`        | About page: eyebrow (`title`), headline (`subtitle`), paragraphs, focus areas and achievements |
| `stats`        | Number tiles                                                                     |
| `services`     | Services on the home page. `featured: true` highlights a service and lists it first |
| `testimonials` | Client quotes                                                                    |
| `journey`      | Experience and education timeline                                                |
| `contact`      | Email, phone, location and response time on the contact page. The "Email me" button uses `email` |
| `faqs`         | Questions on the contact page                                                    |
| `footer`       | Brand name, tagline and site description (also used for SEO), plus the copyright line |
| `projects`     | Project cards and the case-study pages                                           |

### Adding a project

Copy an entry in `projects` and change it:

- `slug`: the page URL (`/projects/<slug>`). Use lowercase letters, numbers and dashes, and keep it unique.
- `order`: position in lists, lowest first. The lowest is the featured project on the home page.
- `id`: any unique number.
- `image`: the cover image. `images`: the gallery.
- `video` (optional): a YouTube link, embedded on the project page.
- `githubUrl`, `demoUrl` (optional): buttons on the project page.

### Images

Put images in `public/images/` and reference them as `/images/...`. Recommended shapes:

- Project covers: 16:10
- Gallery images: 4:3
- Profile photo: 4:5

To use images hosted elsewhere, allow the host in `images.remotePatterns` in `next.config.ts`.

## Deploying

Deploy anywhere that runs Next.js. On Vercel, import the repository and it works with no extra configuration.

In your hosting provider, set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`). It's used for canonical URLs, the sitemap and social cards.

To update the live site, edit the content or images, then commit and push. Your host rebuilds the site automatically.

## Project structure

```
src/app/(site)/        pages: home, about, projects, project detail, contact
src/app/               root layout, 404, sitemap, robots, favicon and social card
src/components/site/   UI components
src/lib/data.json      all site content
src/lib/site.ts        content helpers and page metadata
src/types/index.ts     content types
public/images/         images
docs/                  README screenshots
```
