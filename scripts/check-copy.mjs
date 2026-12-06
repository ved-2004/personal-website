// Fails if site copy contains an em dash or a banned word.
// Checks content/, app/, components/, lib/ and, after a build, the generated HTML.
import fs from "node:fs";
import path from "node:path";

const BANNED = [/—/, /passionate/i, /cutting[- ]edge/i, /revolutionary/i];
const SOURCES = ["content", "app", "components", "lib"];
const BUILT = ".next/server/app";

function files(dir, wanted) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === "_generated" ? [] : files(p, wanted);
    return wanted.test(e.name) ? [p] : [];
  });
}

const targets = [
  ...SOURCES.flatMap((d) => files(d, /\.(md|json|tsx?|css)$/)),
  ...files(BUILT, /\.(html|body)$/),
];

let failed = 0;
for (const file of targets) {
  const text = fs.readFileSync(file, "utf8");
  for (const pattern of BANNED) {
    const hit = text.match(pattern);
    if (hit) {
      failed++;
      console.error(`${file}: "${hit[0]}" near "${text.slice(Math.max(0, hit.index - 40), hit.index + 40).replace(/\s+/g, " ")}"`);
    }
  }
}
console.log(failed ? `${failed} problem(s)` : `Copy check passed (${targets.length} files)`);
process.exit(failed ? 1 : 0);
