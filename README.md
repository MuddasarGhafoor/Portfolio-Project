# Portfolio

A fast, fully static portfolio built with Next.js 16, React 19 and Tailwind CSS 4. It includes a light/dark theme, SEO metadata, a sitemap, social preview cards and a generated favicon.

All content and images are dummy placeholders. Replace them with your own.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm start      # serve the production build
```

## Editing content

All text lives in **`src/lib/data.json`**. Edit it, save, and the dev server reloads. The file is type-checked against `src/types/index.ts`, so a missing or misspelled field fails the build with an error that names it.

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

## Site URL

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) in your hosting provider's environment variables. It is used for canonical URLs, the sitemap and social cards, and it's the only setting the site needs.

## Deploying

Deploy anywhere that runs Next.js. On Vercel, import the repository and it works with no extra configuration. To update the site, edit `data.json` (or images), then commit and push. Your host rebuilds the site automatically.

## Project structure

```
src/app/(site)/        pages: home, about, projects, project detail, contact
src/app/               root layout, 404, sitemap, robots, favicon and social card
src/components/site/   UI components
src/lib/data.json      all site content
src/lib/site.ts        content helpers and page metadata
src/types/index.ts     content types
public/images/         images
```
