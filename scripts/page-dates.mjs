#!/usr/bin/env node
// Keeps src/lib/page-dates.json: the real "last changed" date of every page in
// the sitemap. The sitemap's <lastmod> and the IndexNow workflow read it, so a
// page only reports a change when its own content changed.
//
// Each page's date moves only when the text that makes up THAT page changes:
//   - a service, town or help page: its own entry in services-content.ts,
//     local-pages.ts or help-content.ts (editing Hove leaves Lewes alone);
//   - a fixed page: its page.tsx plus its own content files (listed below).
// Shared parts (header, footer, styling, templates) don't count: they are not
// a change to what the page says, and bumping every date for them is exactly
// what teaches Google to ignore lastmod.
//
//   node scripts/page-dates.mjs          update after editing content (run before committing)
//   node scripts/page-dates.mjs --check  report pages whose date is out of step (exit 1 if any)
//   node scripts/page-dates.mjs --seed   rebuild every date from git history
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const OUT = "src/lib/page-dates.json";
const SERVICES = "src/lib/services-content.ts";
const TOWNS = "src/lib/local-pages.ts";
const HELP = "src/lib/help-content.ts";

// Fixed pages and the files that hold their own content.
const STATIC = {
  "": [
    "src/app/page.tsx",
    "src/components/home/Hero.tsx",
    "src/components/home/HomeSections.tsx",
    "src/components/home/ServicesDev.tsx",
    "src/components/home/HelpBento.tsx",
    "src/components/home/WhosComing.tsx",
    "src/components/home/Faq.tsx",
  ],
  "/services": ["src/app/services/page.tsx"],
  "/areas": ["src/app/areas/page.tsx"],
  "/about": ["src/app/about/page.tsx"],
  "/reviews": ["src/app/reviews/page.tsx", "src/lib/reviews.ts"],
  "/recent-work": ["src/app/recent-work/page.tsx", "src/lib/recent-work.ts"],
  "/contact": ["src/app/contact/page.tsx"],
  "/privacy-policy": ["src/app/privacy-policy/page.tsx"],
  "/help": ["src/app/help/page.tsx"],
};

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 << 20 });

/** The `{ slug: "x", ... }` entries of an array, keyed by slug. */
function entries(text, startMarker, endMarker) {
  let s = text.indexOf(startMarker);
  if (s < 0) return {};
  let e = endMarker ? text.indexOf(endMarker, s) : -1;
  const body = text.slice(s, e < 0 ? undefined : e);
  const out = {};
  const parts = body.split(/\n  \{\n    slug: "/).slice(1);
  for (const p of parts) {
    const slug = p.slice(0, p.indexOf('"'));
    out[slug] = p.replace(/\n\];[\s\S]*$/, "");
  }
  return out;
}

const blocks = {
  services: (t) => entries(t, "export const SERVICE_CONTENT"),
  towns: (t) => entries(t, "export const LOCAL_TOWNS", "export const WAVE_2_TOWNS"),
  help: (t) => entries(t, "export const HELP_PAGES"),
};

/** Every sitemap route → how to read its content from a file getter. */
function routes(read) {
  const r = {};
  for (const [path, files] of Object.entries(STATIC)) {
    r[path] = { files, content: (rd) => files.map((f) => rd(f) ?? "").join("\n\0\n") };
  }
  const families = [
    [SERVICES, blocks.services, (s) => `/services/${s}`],
    [TOWNS, blocks.towns, (s) => `/${s}`],
    [HELP, blocks.help, (s) => `/help/${s}`],
  ];
  for (const [file, pick, toPath] of families) {
    for (const slug of Object.keys(pick(read(file) ?? ""))) {
      r[toPath(slug)] = { files: [file], content: (rd) => pick(rd(file) ?? "")[slug] ?? "" };
    }
  }
  return r;
}

const norm = (s) => s.replace(/[ \t]+$/gm, "").trim();
const hash = (s) => createHash("sha256").update(norm(s)).digest("hex").slice(0, 16);
const today = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());

const readNow = (f) => (existsSync(f) ? readFileSync(f, "utf8") : null);
const readAt = (sha) => (f) => {
  try {
    return git("show", `${sha}:${f}`);
  } catch {
    return null;
  }
};

const mode = process.argv[2] ?? "";
const current = routes(readNow);
const stored = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};

if (mode === "--seed") {
  if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
    console.error("Shallow clone: run `git fetch --unshallow` first so the history is complete.");
    process.exit(1);
  }
  const out = {};
  for (const [path, def] of Object.entries(current)) {
    const now = hash(def.content(readNow));
    const log = git("log", "--format=%H %cs", "--", ...def.files).trim().split("\n").filter(Boolean);
    let date = log.length ? log[log.length - 1].split(" ")[1] : today();
    let newer = null;
    for (const line of log) {
      const [sha, d] = line.split(" ");
      if (hash(def.content(readAt(sha))) !== now) {
        if (newer) date = newer;
        break;
      }
      newer = d;
      date = d;
    }
    out[path] = { date, hash: now };
  }
  write(out);
  console.log(`Seeded ${Object.keys(out).length} pages from git history.`);
} else {
  const out = {};
  const changed = [];
  for (const [path, def] of Object.entries(current)) {
    const h = hash(def.content(readNow));
    const prev = stored[path];
    if (prev && prev.hash === h) out[path] = prev;
    else {
      out[path] = { date: today(), hash: h };
      changed.push(path || "/");
    }
  }
  const removed = Object.keys(stored).filter((p) => !(p in current));
  if (mode === "--check") {
    if (changed.length || removed.length) {
      console.warn(
        `page-dates: out of step for ${[...changed, ...removed].join(", ")}. ` +
          "Run `node scripts/page-dates.mjs` and commit src/lib/page-dates.json.",
      );
      process.exit(1);
    }
    console.log("page-dates: every page date is in step.");
  } else {
    write(out);
    console.log(changed.length ? `Dated today: ${changed.join(", ")}` : "No page content changed.");
    if (removed.length) console.log(`Dropped: ${removed.join(", ")}`);
  }
}

function write(obj) {
  const sorted = Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n");
}
