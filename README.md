<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/guato-rocketry-mark-white.svg">
    <source media="(prefers-color-scheme: light)" srcset="public/brand/guato-rocketry-mark-black.svg">
    <img src="public/brand/guato-rocketry-mark-black.svg" width="96" alt="Guato Rocketry logo: a letter G shaped like a rocket nose cone">
  </picture>
</p>

<h1 align="center">Guato Rocketry</h1>

<p align="center">
  A home rocketry project to understand aerospace work from the ground up<br>
  and show my son how things work.
</p>

<p align="center">
  <a href="https://guatorocketry.com"><b>Live site</b></a> ·
  <a href="https://guatorocketry.com/rockets/jd-1"><b>JD-1</b></a> ·
  <a href="https://guatorocketry.com/engineering"><b>Stability lab</b></a> ·
  <a href="https://guatorocketry.com/checklist"><b>Launch checklist</b></a> ·
  <a href="https://guatorocketry.com/log"><b>Build log</b></a>
</p>

<p align="center">
  <a href="https://github.com/MrGuato"><img src="https://img.shields.io/badge/Made%20with%20%E2%9D%A4%EF%B8%8F-by%20Jonathan-red?style=flat-square" alt="Made with love by Jonathan"></a>
  <a href="https://github.com/MrGuato/guato-rocketry/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/MrGuato/guato-rocketry/ci.yml?branch=main&style=flat-square&label=ci" alt="CI status"></a>
  <a href="https://guatorocketry.com"><img src="https://img.shields.io/website?url=https%3A%2F%2Fguatorocketry.com&style=flat-square&logo=vercel&label=site" alt="Site status"></a>
  <a href="package.json"><img src="https://img.shields.io/github/package-json/dependency-version/MrGuato/guato-rocketry/next?style=flat-square&logo=nextdotjs&label=next.js" alt="Next.js version"></a>
  <a href="package.json"><img src="https://img.shields.io/github/package-json/dependency-version/MrGuato/guato-rocketry/dev/typescript?style=flat-square&logo=typescript&logoColor=white&label=typescript" alt="TypeScript version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MrGuato/guato-rocketry?style=flat-square" alt="License: MIT"></a>
  <a href="https://github.com/MrGuato/guato-rocketry/commits/main"><img src="https://img.shields.io/github/last-commit/MrGuato/guato-rocketry?style=flat-square" alt="Last commit"></a>
</p>

<p align="center">
  <a href="https://guatorocketry.com"><img src="app/opengraph-image.jpg" width="100%" alt="Rendering of JD-1, a white rocket with red fins and a green nose, on a launch rod against a blue sky"></a>
</p>

<p align="center"><sub>A render from JD-1's CAD dimensions. Nothing is built or flown yet.</sub></p>

## Why this exists

I work in aerospace security and infrastructure, and I do my best work alongside other teams, when I understand what they do and how my decisions affect their workflow. So I'm working through a small version of that work at home: CAD, printed parts, launch limits, an inspection and a launch checklist. My son gets to see physics he can hold.

Everything here is about my own hobby rockets. It says nothing about my employer's work, systems or security controls.

This is unguided hobby rocketry with commercial motors, inside the [NAR model rocket safety code](https://nar.org/ModelRocketSafetyCode).

## How I work

I'm self-taught: AI models help with the CAD and the math, and YouTube shows me how other people build. An experienced flyer will inspect JD-1 before its first launch.

## The rockets

| | JD+N-1B | JD+N-1 | JD-1 |
| --- | --- | --- | --- |
| Job | Build with my son | First test model | First mid-power build |
| Body | Plastic bottle | 12 in gift-wrap tube | 640 mm of 66 mm cardboard tube |
| Printed parts | None | None | 11 pieces, PETG |
| Power | Vinegar and baking soda | Estes B6-2 | Estes E16-4, then F15-4 |
| Status | Next to build | After the bottle rocket | Designed, not printed |

JD is me, N is my son, and 1 is for our first test model. JD+N-1B follows [a video by Science with Dee](https://www.youtube.com/shorts/kgN3e4JDgQ0).

## What's on the site

- All three rockets as 3D models you can turn
- JD-1 taken apart to show what each part does, plus the loads it is designed for and the limits it won't fly past
- A stability lab: change the fins, tube, motor or nose weight and watch the margin move. It's a learning tool, so weigh and balance the real rocket
- A simulated flight on both motors, using measured thrust data from [ThrustCurve](https://www.thrustcurve.org/motors/Estes/E16)
- A launch checklist for JD+N-1 and JD-1 that remembers what you've checked
- Seven habits from rocketry, each matched to security work
- Four motor-free rocket activities for kids
- A build log

Built with Next.js, TypeScript, Tailwind CSS and three.js, and hosted on Vercel.

## License

[MIT](LICENSE). A personal hobby project, not connected to or endorsed by any employer.
