# DDA256 · Creative Coding I portfolio

A student portfolio template for Fall 2026 with a playable example for each of the 11 assignments and the final project. The main gallery follows the syllabus. The **Class demos** disclosure opens the original 14 reference sketches. The assignment examples adapt instructor studies where they fit and include the source credits on each page.

## Preview your copy

Copy the repository to your own GitHub repository or download it with **Code → Download ZIP** and extract it. Run this from the extracted folder or repository root:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the local gallery](http://127.0.0.1:8080/). Click a project, play the preview, and use the close control to return to the still. The page URL includes the project slug so you can share a specific project.

## Build your portfolio

1. Inventory the assignments, final project, and reel. Find the original sketches, covers, process notes, and approved files for each. Record missing material and credits.
2. Start with the structure of `content/assignments/self-portrait/`. Create a folder per project with a stable slug, a `project.md`, a cover, and a runnable entry point if you have one. Use a distinct folder for your final project. List your Markdown files in `content/projects.json` in syllabus order. Entries with `"group": "demo"` appear inside the Class demos disclosure; drop those entries when you publish your own portfolio if you prefer.
3. Replace the entries in your catalog with your own work. Customize the page title, About copy, and sharing metadata in `index.html`. Replace the gallery image metadata with your own cover.
4. Give each project a brief, process notes, and credited assets. The brief summarizes the assignment. In Process, describe the choices you made, a change after testing or critique, and anything you would revise. Note any instructor-authorized AI assistance and what it contributed.
5. Test the gallery, each project URL, play/close, and downloads on a desktop and a narrow screen. Include your semester reel as a linked or embedded project. Open every download and check what is inside before sharing.

### Project file

Paths in front matter and Markdown resolve from the folder containing `project.md`.

```markdown
---
title: Drawing Machine
label: Assignment 02
index: 02
medium: p5.js
year: 2026
series: Fall 2026 DDA256
media: media/cover.png
preview: media/preview.png
embed: sketch/index.html
source: sketch/sketch.js
alt: Describe what the project preview shows
summary: Describe what visitors will see or do in one sentence.
downloads:
  - Project files (ZIP) | downloads/drawing-machine.zip
---
# Brief

Summarize the assignment and name your approach.

# Process

Describe an iteration and how to try the finished sketch.
Credit your references and assets here.
```

- `media` supplies the grid and carousel cover. The first file is the cover. Further entries appear as additional media.
- `preview` is the larger still shown in the presentation frame. It defaults to the cover. Omit `embed` for a still or a supported video/PDF presentation.
- `source` points to the full JavaScript for the copyable code panel. Edit the actual sketch file. Course sketches that use `windowWidth` and `windowHeight` fit the player frame. Keep the shared `content/sketch.css` and `content/sketch-runtime.js` if your sketch imports them.
- `downloads` lists files as `Label | relative/path`. Put any ZIP you want to offer into the project folder and link it here. Include the entry HTML, code, required assets, and any shared files needed to run it. Preserve their relative paths. A hosted file can also be listed by URL. Omit the field when there is nothing to share.

## Fall 2026 assignment checklist

Based on the DDA256-01 syllabus, assignment table and course calendar. Check your section’s current instructions for requirements and due dates.

| Assignment | Syllabus focus |
| --- | --- |
| 1. Self Portrait | Build a self portrait with basic shapes, lines, and color. |
| 2. Drawing Machine | Build a custom drawing tool with operators, loops, and variables. |
| 3. If, Then… | Use the course prompt for details. The calendar introduces conditions, input events, and range mapping. |
| 4. Color Story | Tell a story with pixels, arrays, and media. |
| 5. Q&A | Make an interactive text piece. |
| 6. Iterative Pattern | Use transformations and the push/pop matrix to build a patterned composition. |
| 7. Custom Creature | Define a creature class with constructor parameters for its attributes. |
| 8. Parametric Creature(s) | Use arrays to produce variations of the creature from Assignment 7. |
| 9. Living Motion | Create moving objects with a lifespan using a class. |
| 10. Data Portrait | Use a dataset and DOM features to present a portrait. |
| 11. Virtual World | Build an experiential world with WebGL and sound. |
| Final Project | Combine multiple techniques from the semester in a freeform project. |
| Semester reel | Create a video reel of the assignments and final project. |

Original demos are in the [p5.js editor collection](https://editor.p5js.org/lborisso/collections/82rOA1jdy). The template adapts the brief, process, download, and authoring structure of [portfolio-cpai](https://github.com/languel/portfolio-cpai).

## Use an agent or publish

Give a coding agent [AGENTS.md](AGENTS.md), your current course checklist, and the locations of your original files and approved review frames. Ask it to report anything missing and preview the finished portfolio.

For GitHub Pages, choose **Settings → Pages → Build and deployment → GitHub Actions** in your own repository. The included workflow publishes the site on pushes to `main` after Pages is enabled. Open the deployed site and test a direct project URL, the sketch player, and a download under the repository URL.
