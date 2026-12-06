// Drafts Research, Projects and Timeline files from "The Work" database.
// Run only when you want to: NOTION_TOKEN=... npm run sync-notion
//
// It writes to content/_generated/, which the site does NOT read. Compare the drafts
// with content/ and copy over what you want. It never changes Notion.
//
// Rules, matching the site's content rules:
//   - Facts "Ready" and no "?" in My part or To confirm: outcome, my part and key numbers.
//   - Anything else: title and a neutral line only, no numbers.
//   - Paused/Dead, Dead and Idea rows are skipped. Archive rows are marked "earlier".
import fs from "node:fs";
import path from "node:path";
import { Client } from "@notionhq/client";

const DATA_SOURCE = "76980b3a-66af-4a10-be78-d430634e7e52";
const OUT = path.join("content", "_generated");

if (!process.env.NOTION_TOKEN) {
  console.error("Set NOTION_TOKEN to an integration that has access to The Work.");
  process.exit(1);
}

const notion = new Client({ auth: process.env.NOTION_TOKEN, notionVersion: "2025-09-03" });
const text = (p) => (p?.rich_text ?? p?.title ?? []).map((t) => t.plain_text).join("").replace(/\s*—\s*/g, ", ").trim();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

const rows = [];
let cursor;
do {
  const page = await notion.dataSources.query({ data_source_id: DATA_SOURCE, start_cursor: cursor });
  rows.push(...page.results);
  cursor = page.has_more ? page.next_cursor : undefined;
} while (cursor);

fs.mkdirSync(OUT, { recursive: true });
const unconfirmed = [];
let written = 0;

for (const row of rows) {
  const p = row.properties;
  const name = text(p.Name);
  const status = p.Status?.select?.name;
  const type = p.Type?.select?.name ?? "Work";
  if (!name || type === "Writing" || ["Paused/Dead", "Dead", "Idea"].includes(status)) continue;

  const ready =
    p.Facts?.select?.name === "Ready" && !text(p["My part"]).includes("?") && !text(p["To confirm"]).includes("?");
  if (!ready) unconfirmed.push(name);

  const fm = {
    title: name,
    type,
    status: status ?? "",
    group: status === "Archive" ? "earlier" : "main",
    start: p.Timeframe?.date?.start?.slice(0, 7) ?? "",
    end: p.Timeframe?.date?.end?.slice(0, 7) ?? "",
    link: p.Link?.url ?? "",
    confirmed: ready,
  };
  const body = ready
    ? [text(p.Outcome), `My part: ${text(p["My part"])}`, `Key numbers: ${text(p["Key numbers"])}`].join("\n\n")
    : `A ${type.toLowerCase()}. Details to be confirmed.`;
  const front = Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join("\n");
  fs.writeFileSync(path.join(OUT, `${slugify(name)}.md`), `---\n${front}\n---\n\n${body}\n`);
  written++;
}

console.log(`Wrote ${written} drafts to ${OUT}/`);
if (unconfirmed.length) console.log(`Not confirmed (title only):\n  - ${unconfirmed.join("\n  - ")}`);
