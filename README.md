<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/guato-rocketry-mark-white.svg">
    <source media="(prefers-color-scheme: light)" srcset="public/brand/guato-rocketry-mark-black.svg">
    <img src="public/brand/guato-rocketry-mark-black.svg" width="96" alt="Guato Rocketry logo: a letter G shaped like a rocket nose cone">
  </picture>
</p>

<h1 align="center">Guato Rocketry</h1>

<p align="center">
  A beginner's rocketry project to learn how engineers think, get better at aerospace security<br>
  and show my son how things work.
</p>

<p align="center">
  <a href="https://guato-rocketry.vercel.app"><b>Live site</b></a> ·
  <a href="https://guato-rocketry.vercel.app/rockets/jd-1"><b>JD-1</b></a> ·
  <a href="https://guato-rocketry.vercel.app/engineering"><b>Stability lab</b></a> ·
  <a href="https://guato-rocketry.vercel.app/log"><b>Build log</b></a>
</p>

<p align="center">
  <a href="https://github.com/MrGuato"><img src="https://img.shields.io/badge/Made%20with%20%E2%9D%A4%EF%B8%8F-by%20Jonathan-red?style=flat-square" alt="Made with love by Jonathan"></a>
  <a href="https://github.com/MrGuato/guato-rocketry/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/MrGuato/guato-rocketry/ci.yml?branch=main&style=flat-square&label=ci" alt="CI status"></a>
  <a href="https://guato-rocketry.vercel.app"><img src="https://img.shields.io/website?url=https%3A%2F%2Fguato-rocketry.vercel.app&style=flat-square&logo=vercel&label=site" alt="Site status"></a>
  <a href="package.json"><img src="https://img.shields.io/github/package-json/dependency-version/MrGuato/guato-rocketry/next?style=flat-square&logo=nextdotjs&label=next.js" alt="Next.js version"></a>
  <a href="package.json"><img src="https://img.shields.io/github/package-json/dependency-version/MrGuato/guato-rocketry/dev/typescript?style=flat-square&logo=typescript&logoColor=white&label=typescript" alt="TypeScript version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MrGuato/guato-rocketry?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/MrGuato/guato-rocketry/commits/main"><img src="https://img.shields.io/github/last-commit/MrGuato/guato-rocketry?style=flat-square" alt="Last commit"></a>
</p>

<p align="center">
  <a href="https://guato-rocketry.vercel.app"><img src="app/opengraph-image.jpg" width="100%" alt="Rendering of JD-1, a white rocket with red fins and a green nose, on a launch rod against a blue sky"></a>
</p>

<p align="center"><sub>A render from JD-1's CAD dimensions. Nothing is built or flown yet.</sub></p>

---

```bash
git clone https://github.com/MrGuato/guato-rocketry.git
cd guato-rocketry
npm install
npm run dev
```

Open http://localhost:3000. Needs Node 22 or newer. There is no database, no tracking and no environment variable to set.

## Why this exists

I work in aerospace security and infrastructure, and I do my best work alongside other teams, when I understand what they do and how my decisions affect their workflow. So I'm working through a small version of it at home: CAD, printed parts, test limits, inspections and a launch checklist. My son gets to see physics he can hold.

Everything here is about my own hobby rockets. It says nothing about my employer's work, systems or security controls.

This is unguided hobby rocketry with commercial motors, inside the [NAR model rocket safety code](https://nar.org/ModelRocketSafetyCode).

## How I'm learning

I'm new to rockets, and I'm teaching myself with AI models and YouTube. The models help me with the CAD and walk me through the math. They can be wrong, so an experienced flyer checks JD-1 and its numbers before it goes near a pad.

## The rockets

| | JD+N-1B | JD+N-1 | JD-1 |
| --- | --- | --- | --- |
| Job | Build with my son | First test model | First mid-power build |
| Body | Plastic bottle | 12 in gift-wrap tube | 640 mm of 66 mm cardboard tube |
| Printed parts | None | None | 11 pieces, PETG |
| Power | Vinegar and baking soda | Estes B6-2 | Estes E16-4 |
| Status | Planned | Next to build | Designed, not printed |

JD is me, N is my son, and 1 is for our first test model. JD+N-1B follows [a video by Science with Dee](https://www.youtube.com/shorts/kgN3e4JDgQ0).

## What's on the site

- Every part of JD-1, the loads it is designed for and the limits it won't fly past
- A stability lab: change the fins, tube, motor or nose weight and watch the margin move
- Seven habits from rocketry, each matched to security work
- Four rocket activities for kids that need no motor
- A build log

## The stability model

[`lib/stability.ts`](lib/stability.ts) finds the pressure center with the Barrowman equations and the balance point from a mass breakdown. At JD-1's real dimensions it matches the CAD model:

| Motor | Mass | Balance point | Pressure center | Margin |
| --- | --- | --- | --- | --- |
| E16-4 | 427.7 g | 569 mm | 686 mm | 1.76 calibers |
| F15-4 | 449.7 g | 582 mm | 686 mm | 1.58 calibers |

Distances are from the nose tip. Glue and paint aren't included, and they move the balance point back by about 15 mm. The tests in [`lib/stability.test.ts`](lib/stability.test.ts) hold the model to those numbers. It is a learning tool, so check a real rocket on a scale.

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

The build stops and names the file if a field is missing.

## Commands

```bash
npm run dev         # local server
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm test            # stability model tests
npm run build       # production build
```

CI runs the last four on every push and pull request. Vercel deploys `main`.

## What's in the repo

```
guato-rocketry/
+-- app/                  Pages, one folder per route
+-- components/           Shared UI, the logo and the stability lab
+-- content/log/          Build log entries in Markdown
+-- lib/program.ts        Progress, specs, parts, motors and limits
+-- lib/lessons.ts        Rocketry and security lessons
+-- lib/stability.ts      Stability model
+-- public/brand/         Logo in black and in white
+-- public/images/        Renders made from the CAD dimensions
+-- .github/workflows/    CI
```

Built with Next.js, TypeScript and Tailwind CSS. Every page is static.

## License

[MIT](LICENSE). A personal hobby project, not connected to or endorsed by any employer.
