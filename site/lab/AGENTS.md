# Lab: round-two designs

- Four refined designs for Emma's portfolio, built after Emma and Max reviewed the twelve in `../archive/round-1/` (2026-12-21).
  - `musee.html`, `nympheas.html`, `bibliotheque.html`, `livre.html`; `index.html` is the review wall.
- This is the master version of the site: everything is included. Shorter versions for a given reader are cut from it later.
- Not the public home page. `../index.html` stays the starter page until one design is chosen.

## How a design is built

- One self-contained HTML file: inline CSS and JS, no framework, no build step. Google Fonts by `<link>` only.
- Scripts at the end of `<body>`, in this order: `shared/data.js`, `shared/diagrams.js`, `shared/diagram.js`, `shared/kit.js`, `shared/mocks.js`, the design's own script, `shared/switcher.js`.
- All content comes from `window.PORTFOLIO` through `KIT`. Nothing is hard-coded, and nothing is invented.
- `shared/data.js` and `shared/diagrams.js` are generated (see the project notes for the commands); never edit them by hand.
- `assets/` holds screenshots and the demo video copied from private sources. It is git-ignored. Do not commit it.

## Rules agreed with Emma and Max

### Text
- Emma's text is used word for word. Do not rewrite, shorten, summarise or "improve" it.
  - Layout may break a long paragraph into its sentences (`KIT.sentences`) or fold detail behind a control; the words stay.
- Interface words (labels, buttons, headings) are plain, short and in sentence case. No marketing language, no em-dashes.
- The link to her CV is labelled "CV".

### Clarity first
- Within two seconds a visitor must see what the page is (19 projects, three groups) and that each one opens.
- Every project has a visible title and a visible way to open it. Never rely on hover alone.
- Clean, calm and high-contrast. Body text is dark on light at a comfortable size. No grey italic for anything that matters.
- Less on screen. If an element does not help someone find or understand a project, remove it.
- Regular alignment. Nothing overlaps, nothing is clipped, at 1440, 1024 and 390 pixels wide.
- Default order is by group, in Emma's order. Never by date by default.

### Numbers
- A number is never the picture. No big figure sitting alone as decoration.
- Every metric is written so the reader knows what it measures, in normal readable type: what, then how much (`statLabel` with `stat`).

### Pictures
- A screenshot shows what a tool looked like. A diagram explains how it works. Keep them apart and label them.
- Diagrams are drawn in HTML from `window.DIAGRAMS` with `KIT.diagramEl`, in the design's own style. No diagram PNGs.
- Diagrams sit inside the story, next to the text they explain. Never a pile of diagrams at the end.
- Every screenshot and the video are included and enlarge on click (`KIT.mediaEl`).
- Where a project has no screenshot, it gets a painting chosen because it relates to the tool (`p.art`), with its credit. Picture credits are listed.

### Story
- Say why the projects exist and how they fit together before listing them: the six questions, the five months, who uses what.
- A project page reads in order: problem, challenge, how she handled it, how it works, safeguards, result, then what it looks like, concepts, code.
- Key facts (made for, in use since, built with, AI when it runs, before, after, result) stay visible beside the story.

### Personality
- The idea that carries a design must do real work for the content. Anything interactive relates to what Emma did.
- Art history is her interest (Ancient Egypt, the Italian Renaissance, the Impressionists). It is a nod, never a costume.
- Travel is out of scope as a theme.
- Keep the author section, the glossary and the picture credits.
