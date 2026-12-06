# World History and Geography Learning Hub
Static site for GitHub Pages, built to match the Utah Studies hub. No build step, no dependencies. Currently holds Unit 3, Classical Societies; later units will be added the same way.

## Publish
1. Settings > Pages > Source: "Deploy from a branch" > branch `main`, folder `/ (root)` > Save.
2. The site opens at the address Pages shows. YouTube videos play on the page only from a `github.io` address; elsewhere the video tile opens YouTube.

## Edit
Open the repository in Claude Code and say what to change, for example:
"Add this Google Doc to the Unit 3 Rule activity: <link>" or "Mark the exam as required."

## Files
- `index.html`: the page shell.
- `data/activities.js`: all sections, introductions, activities, videos, and on-page readings. Most edits happen only here.
- `assets/site.js`: builds the pages. `assets/style.css`: look (maroon and gold school colors).

## Preview
`python3 -m http.server`, then open http://localhost:8000.
