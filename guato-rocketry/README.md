# Guato Rocketry

The site for my hobby rocketry project: JD-1, JD+N-1 (the small test rocket), a stability model and a build log.

Next.js (App Router), TypeScript and Tailwind CSS. Every page is static. There is no database, no tracking and no environment variable to set.

## Run it

```sh
npm install
npm run dev
```

Needs Node 22 or newer. Before pushing:

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Add a build log entry

Create a file in `content/log`, for example `004-first-print.md`. The file name becomes the address.

```md
---
title: First parts off the printer
date: 2027-01-20
topic: Build
summary: One sentence for the list page.
---

Write the entry in Markdown.
```

The build stops with the file name if a field is missing.

## Update the project

| To change | Edit |
| --- | --- |
| Progress (`done`, `next`, `later`) | `gates` in `lib/program.ts` |
| Specs, parts, motors and limits | `lib/program.ts` |
| Rocketry and security lessons | `lib/lessons.ts` |
| Stability model | `lib/stability.ts`, with tests in `lib/stability.test.ts` |
| Colors and type | `@theme` in `app/globals.css` |
| Links and navigation | `lib/site.ts` |

If JD-1's dimensions change, update `lib/stability.ts` and the test values with it.

## Pictures

The images in `public/images` are renders made from JD-1's CAD dimensions. To use a real photo, save it over the matching file or change the import on the page, then update the `alt` text and the caption under the home page picture.

The logo is in `public/brand`, in black and in white. The site draws it from `components/logo.tsx`.

## Deploy on Vercel

Import the repository at vercel.com/new. The defaults work. The production address is picked up from Vercel for the sitemap and link previews.
