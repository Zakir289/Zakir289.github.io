# Zakir Elahi — Portfolio

Personal portfolio and notes site built on the [AstroPaper](https://github.com/satnaing/astro-paper) theme (Astro + Tailwind CSS). It's the same theme used by vishwas.dev.

## Run it

Requires Node.js 22.23.4 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type-check, build to dist/, build the search index
pnpm preview    # serve the production build
```

## Where to edit

| What                                                 | File                         |
| ---------------------------------------------------- | ---------------------------- |
| Site title, URL, socials, features                   | `astro-paper.config.ts`      |
| Intro, stats, experience timeline, skills, education | `src/data/resume.ts`         |
| Project case studies (one Markdown file each)        | `src/content/projects/*.md`  |
| Notes / blog posts                                   | `src/content/posts/*.md`     |
| About page                                           | `src/content/pages/about.md` |
| Home page layout                                     | `src/pages/index.astro`      |
| Colors (light and dark)                              | `src/styles/theme.css`       |

### Adding a project

Create `src/content/projects/my-project.md`:

```md
---
title: "Project name"
description: "One or two sentences."
company: "Company"
period: "2024 – 2025"
role: "What you did"
impact: "One headline result" # optional, shown on the card
tech: ["React", "Node.js"]
featured: true # show on the home page
order: 7 # lower numbers are listed first
---

## The problem

## What I built

## Result
```

### Adding a note

Create `src/content/posts/my-note.md` with `title`, `description`, `pubDatetime` and `tags` in the frontmatter. Set `draft: true` to hide it.

## Before you publish

- [ ] Review every case study in `src/content/projects/`. The "problem" and implementation details expand on your resume. Change anything that isn't exactly how it happened, and remove anything your employer wouldn't want public.
- [ ] Fill in the `TODO` comments (search the project for `TODO`).
- [ ] Optional: add a favicon at `public/favicon.svg`.

## Deploy

The site is hosted on GitHub Pages at **https://zakir289.github.io/AboutMe/**. The plain address https://zakir289.github.io/ (and `/aboutme`) redirects there.

Every push to the `main` branch runs `.github/workflows/deploy.yml`, which builds the site, places it under `/AboutMe` with `scripts/prepare-pages.sh`, and publishes it. Progress shows under the repo's **Actions** tab; a deploy usually takes 1–2 minutes.

To use a custom domain later, add it under the repo's Settings → Pages, then change `site.url` in `astro-paper.config.ts`. To move the site to a different path, change `base` in `astro.config.ts` and `BASE` in `scripts/prepare-pages.sh`.

## Credits

Theme: [AstroPaper](https://github.com/satnaing/astro-paper) by Sat Naing, MIT licence (see `LICENSE`).
