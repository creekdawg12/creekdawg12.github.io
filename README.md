# creekdawg12.github.io

Home page that links every live app on this account: https://creekdawg12.github.io

## How it works

- `index.html` is the whole site. There is no build step.
- When the page loads it asks GitHub for this account's public repos and lists every one that has a live GitHub Pages site. A new public app shows up on its own.
- If GitHub can't be reached, the saved rows inside `index.html` are shown instead. The "App list" cell at the foot of the page says which one you are looking at.
- Private repos, forks, archived repos and this repo itself are never listed.

## Changing it

- **Give an app a hand-written name or blurb.** Add or edit its row in the `<ul id="index">` block of `index.html`. `data-repo` has to match the repo name. An app with no saved row uses its repo name and the description set on GitHub.
- **Send an app's row somewhere other than its github.io address.** Set the Website field on that repo (an `https://` address). The row opens that instead.
- **Keep an app off the page.** Add its repo name, in lowercase, to the `HIDE` list near the top of the script.

## Other files

- `.nojekyll` tells GitHub Pages to serve the files as they are.
- `apple-touch-icon.png` is the icon used when the page is added to a phone home screen.
