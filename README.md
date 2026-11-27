# Sudhish Rithvik — Portfolio

Personal portfolio website built with Next.js (App Router), React 19, TypeScript, Three.js / React Three Fiber, GSAP ScrollTrigger, and Lenis.

## Features

- **Scroll-driven 3D Hero:** Interactive Draco-compressed 3D laptop (React Three Fiber) that opens on scroll and transitions seamlessly into the Selected Work showcase.
- **Selected Work Deck:** Sticky scroll-driven showcase of 5 projects (*BeHive*, *AlphaTime*, *FinTrust*, *AI Automated Billing System*, *Transport Optimizer Rural Areas*).
- **Career Timeline & Education:** Chronological vertical timeline for internships and leadership roles (*FinTech COE CIT*, *PICABORD Technologies*, *Coffee Houses CIT*, *Flex*, *Rane Group*) plus a dedicated Education section.
- **Recognition & Categorized Tech Stack:** 2×2 competition honors grid and an interactive category-filtered Tech Stack grid.
- **WebGL Transitions & Detection Cursor:** Custom GLSL preloader, section wipe transitions, and fine-pointer detection reticle cursor with `prefers-reduced-motion` support.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run capture:header` | Regenerate `public/assets/textures/bg.jpg` from `/assets-render/projects-header` |

## Resume Asset

Place your resume PDF at `public/assets/Sudhish_Resume.pdf` to activate the navbar, hero, and contact resume links.
