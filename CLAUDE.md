# Notes for Claude sessions working in this repo

This is Tate's app index, live at https://creekdawg12.github.io. Read `README.md` first; it explains how the list of apps stays current.

## Ground rules

- **One file site.** `index.html` holds the markup, styles and script. No build step, no framework, no dependencies beyond the Google Fonts link.
- **The design is his pick.** He chose the tile grid ("option B") over three other looks on Nov 30, 2026. Keep the look unless he asks for a change: two columns on a phone, an icon tile per app, colors by group (field, shop, everyday).
- **The list has three sources** (saved tiles, `apps.json`, GitHub's API). Keep all three working. The saved tiles are the fallback when nothing else answers, so when an app is added or renamed, give it a saved tile too, with a drawn icon, a short line and a group.
- **`apps.json` belongs to the workflow.** Never hand-edit or hand-commit it.
- **The page is public.** It does not show the owner's name; keep it that way unless he asks. Private repos must never be listed by the automatic path. An app behind a login can be listed as a `data-fixed` tile when he asks for it (Pond Planner is there at his request).
- **Writing style for anything he reads** (page copy, README, commit messages): no em dashes, plain words, short sentences.
- **Deploys:** GitHub Pages serves the `main` branch as it is ("Deploy from a branch"). A push to `main` is a release, so test before pushing.

## Testing a change

There is no test suite in the repo. Before pushing, load the page in a headless browser from a local web server (not `file://`, or the `apps.json` request fails) and check at least:

- with `apps.json` and the GitHub API both blocked, the saved tiles show and the last line says "Showing the saved list."
- with only `apps.json` answering, it says "Showing the hourly list." and a repo that has no saved tile appears with its initials
- with GitHub answering, it says "Showing the live list."
- a `data-fixed` tile survives every redraw
- phone widths from 320 to 430 px: two columns, no sideways scroll, nothing spilling out of a tile, in light and dark. The "Access code" chip shows its words on tiles 170 px and wider and a lock on narrower ones.
- look at a screenshot, not only the numbers; the icons are hand-drawn paths and are easy to get wrong

Run the list builder against canned data with a stubbed `fetch` rather than the real API.

## After pushing

Check the Actions tab: "pages build and deployment" should pass, and "Refresh app list" runs on every push. Then load the live page and confirm the tile count and the last line of the page.
