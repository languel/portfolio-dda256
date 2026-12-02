---
title: Iterative Pattern
label: Assignment 06
index: 06
meta: p5.js · 2026
medium: p5.js
year: 2026
series: FA26 DDA256
media: cover.png
preview: cover.png
embed: index.html
source: sketch.js
alt: A repeating grid of blue and red crossed bars with yellow centers
summary: A grid of alternating tiles changes angle when you drag.
downloads:
  - Sketch code (JS) | sketch.js
  - Preview (PNG) | cover.png
---
# Brief

Use transformations and the push/pop matrix to create a patterned composition.

# Process

Each tile uses its own origin and rotation. Alternating the rotation creates diagonals across the grid, and pop restores the coordinate system before the next tile is drawn.

Instructor reference: [transformdrawingdemo](https://editor.p5js.org/lborisso/sketches/njReyz4dA).

# Source
