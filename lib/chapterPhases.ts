export const PROJECT_PHASES = {
  travelSvh: 405,
  // keep in sync with --runway-featured-projects in app/evolution.css
  runwaySvh: 505,
  // Keep one hold per FEATURED_PROJECTS entry in lib/data.ts.
  holds: [
    { start: 0, end: 65 / 405, midpoint: 32.5 / 405 },
    { start: 85 / 405, end: 150 / 405, midpoint: 117.5 / 405 },
    { start: 170 / 405, end: 235 / 405, midpoint: 202.5 / 405 },
    { start: 255 / 405, end: 320 / 405, midpoint: 287.5 / 405 },
    { start: 340 / 405, end: 1, midpoint: 372.5 / 405 },
  ],
  transitions: [
    { start: 65 / 405, end: 85 / 405 },
    { start: 150 / 405, end: 170 / 405 },
    { start: 235 / 405, end: 255 / 405 },
    { start: 320 / 405, end: 340 / 405 },
  ],
} as const;
