# creekdawg12.github.io

Home page that links every live app on this account: https://creekdawg12.github.io

It looks like a phone home screen: one tile per app, with an icon, a name and a short line. The icon color shows what the app is for (Field, Shop or Everyday).

## How the list stays current

`index.html` is the whole site. There is no build step. The list of apps comes from three places, each better than the last, and the page works if any of them is missing:

1. **Saved tiles** inside `index.html`. Always there, even with scripts off.
2. **`apps.json`**, refreshed every hour by the workflow in `.github/workflows/app-list.yml`. It holds every public repo on this account that has a live GitHub Pages site. The page reads it from this same site, so it always answers.
3. **GitHub itself**, asked directly by the page. This is the freshest, but phones on shared networks are often refused, which is why `apps.json` exists.

The last line of the page says which one you are looking at: "Showing the saved list", "Showing the hourly list" or "Showing the live list".

A new public repo with a live Pages site shows up on its own, within the hour at most. Until it has a saved tile it gets its initials for an icon, its repo name, and the description set on GitHub. Private repos, forks, archived repos and this repo itself are never listed.

## Changing it

- **Give an app a drawn icon, a hand-written name and a short line.** Add or edit its tile in the `<ul id="index">` block of `index.html`. `data-repo` has to match the repo name. `data-group` is `field`, `shop` or `everyday` and sets the icon color. Keep the line short; two lines on a phone is the target.
- **List an app that is not on GitHub Pages** (for example one hosted on Cloudflare). Add a tile marked `data-fixed` with its full address. GitHub can't see those, so a fixed tile is always listed. Pond Planner is the example, with an "Access code" chip that shrinks to a lock on narrow phones.
- **Send an app's tile somewhere other than its github.io address.** Set the Website field on that repo (an `https://` address). The tile opens that instead.
- **Keep an app off the page.** Add its repo name, in lowercase, to the `HIDE` list near the top of the script.
- **Refresh the list right now.** Open the Actions tab, pick "Refresh app list" and press "Run workflow".

Keep the saved tiles in A to Z order; the page sorts everything that way.

## Files

- `index.html`: the page.
- `apps.json`: written by the workflow. Don't edit it by hand; it is overwritten.
- `.github/workflows/app-list.yml` and `.github/scripts/build-app-list.mjs`: the hourly refresh. It commits only when an app is added, removed or relabeled.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.
- `apple-touch-icon.png`: the icon used when the page is added to a phone home screen.
