# creekdawg12.github.io

Home page that links every live app on this account: https://creekdawg12.github.io

## How the list stays current

`index.html` is the whole site. There is no build step. The list of apps comes from three places, each better than the last, and the page works if any of them is missing:

1. **Saved rows** inside `index.html`. Always there, even with scripts off.
2. **`apps.json`**, refreshed every hour by the workflow in `.github/workflows/app-list.yml`. It holds every public repo on this account that has a live GitHub Pages site. The page reads it from this same site, so it always answers.
3. **GitHub itself**, asked directly by the page. This is the freshest, but phones on shared networks are often refused, which is why `apps.json` exists.

The "App list" cell at the foot of the page says which one you are looking at: Saved copy, Hourly check or Live from GitHub.

A new public repo with a live Pages site shows up on its own, within the hour at most. Private repos, forks, archived repos and this repo itself are never listed.

## Changing it

- **Give an app a hand-written name or blurb.** Add or edit its row in the `<ul id="index">` block of `index.html`. `data-repo` has to match the repo name. An app with no saved row uses its repo name and the description set on GitHub.
- **List an app that is not on GitHub Pages** (for example one hosted on Cloudflare). Add a row marked `data-fixed` with its full address. GitHub can't see those, so a fixed row is always listed. Pond Planner is the example.
- **Send an app's row somewhere other than its github.io address.** Set the Website field on that repo (an `https://` address). The row opens that instead.
- **Keep an app off the page.** Add its repo name, in lowercase, to the `HIDE` list near the top of the script.
- **Refresh the list right now.** Open the Actions tab, pick "Refresh app list" and press "Run workflow".

Keep the saved rows in A to Z order; the page sorts everything that way.

## Files

- `index.html`: the page.
- `apps.json`: written by the workflow. Don't edit it by hand; it is overwritten.
- `.github/workflows/app-list.yml` and `.github/scripts/build-app-list.mjs`: the hourly refresh. It commits only when the list has changed.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.
- `apple-touch-icon.png`: the icon used when the page is added to a phone home screen.
