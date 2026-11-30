// Writes apps.json: this account's public repos that have a live GitHub Pages site.
// Run by .github/workflows/app-list.yml. The home page reads the file this writes,
// so the list stays current on networks where GitHub refuses the page's own lookup.
//
// The file holds only what the page shows (name, description, website), so it
// changes, and gets committed, only when an app is added, removed or relabeled.

import { readFile, writeFile } from "node:fs/promises";

const account = process.env.GITHUB_REPOSITORY_OWNER;
const token = process.env.GITHUB_TOKEN;
const out = new URL("../../apps.json", import.meta.url);

if (!account) {
  console.error("GITHUB_REPOSITORY_OWNER is not set.");
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function listRepos() {
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(
      `https://api.github.com/users/${account}/repos?type=owner&per_page=100&page=${page}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": `${account}-app-index`,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      },
    );
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const batch = await res.json();
    if (!Array.isArray(batch)) throw new Error("GitHub sent something other than a list");
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

// Public, live on Pages, not a fork, not archived, and not this site itself.
function toApps(repos) {
  const self = `${account}.github.io`.toLowerCase();
  return repos
    .filter((r) => r && r.name && r.has_pages && !r.fork && !r.archived && !r.private)
    .filter((r) => r.name.toLowerCase() !== self)
    .map((r) => ({
      name: r.name,
      description: r.description || null,
      homepage: r.homepage || null,
    }))
    .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "en"));
}

let repos = null;
for (let attempt = 1; attempt <= 3 && !repos; attempt++) {
  try {
    repos = await listRepos();
  } catch (err) {
    console.log(`Attempt ${attempt} failed: ${err.message}`);
    if (attempt < 3) await sleep(attempt * 5000);
  }
}

// A bad hour at GitHub should not wipe the list or fail the run. Keep what is there.
if (!repos) {
  console.log("::warning::GitHub could not be reached. Keeping the current list.");
  process.exit(0);
}
const apps = toApps(repos);
if (!apps.length) {
  console.log("::warning::GitHub listed no live apps. Keeping the current list.");
  process.exit(0);
}

const next = JSON.stringify({ account, apps }, null, 2) + "\n";
let current = "";
try {
  current = await readFile(out, "utf8");
} catch {
  // first run: no file yet
}

if (next === current) {
  console.log(`No change: ${apps.length} apps.`);
} else {
  await writeFile(out, next);
  console.log(`Wrote ${apps.length} apps: ${apps.map((a) => a.name).join(", ")}`);
}
