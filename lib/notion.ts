// All site text lives in one Notion database. A database ID is not a secret: nothing can
// be read without NOTION_TOKEN, which stays in the environment and never in this repo.
import { cache } from "react";
import { Client } from "@notionhq/client";

const DATA_SOURCE = process.env.NOTION_SITE_ID ?? "42eb3af7-cee9-8186-88eb-000b3e517b45";
const REVALIDATE = 60;

export type Row = {
  id: string; section: string; name: string; order?: number; home?: number; group: string;
  date: string; end: string; when: string; subtitle: string; summary: string; body: string;
  link: string; links: string; extra: string; stack: string;
};

type Rich = { plain_text: string; href?: string | null };
type Props = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

// Keeps links added in Notion by writing them as Markdown. Em dashes are not used on the site.
const rich = (parts: Rich[] = []) =>
  parts
    .map((t) => (t.href && t.href !== t.plain_text ? `[${t.plain_text}](${t.href})` : t.plain_text))
    .join("")
    .replace(/\s*\u2014\s*/g, ", ")
    .trim();

const text = (p: Props | undefined) => rich(p?.title ?? p?.rich_text);

const client = () =>
  new Client({
    auth: process.env.NOTION_TOKEN,
    notionVersion: "2025-09-03",
    fetch: (url, init) => fetch(url, { ...(init as RequestInit), next: { revalidate: REVALIDATE } }),
  });

const toRow = (id: string, p: Props): Row => ({
  id: id.replace(/-/g, ""),
  section: p.Section?.select?.name ?? "",
  name: (p.Name?.title ?? []).map((t: Rich) => t.plain_text).join("").trim(),
  order: p.Order?.number ?? undefined,
  home: p.Home?.number ?? undefined,
  group: p.Group?.select?.name ?? "",
  date: text(p.Date),
  end: text(p.End),
  when: text(p.When),
  subtitle: text(p.Subtitle),
  summary: text(p.Summary),
  body: text(p.Body),
  link: p.Link?.url ?? "",
  links: (p.Links?.rich_text ?? []).map((t: Rich) => t.plain_text).join(""),
  extra: text(p.Extra),
  stack: text(p.Stack),
});

/** Rows ticked "Show", or null when Notion is not connected and the files should be used. */
export const getRows = cache(async (): Promise<Row[] | null> => {
  if (!process.env.NOTION_TOKEN) return null;
  try {
    const notion = client();
    const rows: Row[] = [];
    let cursor: string | undefined;
    do {
      const page = await notion.dataSources.query({
        data_source_id: DATA_SOURCE,
        filter: { property: "Show", checkbox: { equals: true } },
        start_cursor: cursor,
      });
      for (const r of page.results) if ("properties" in r) rows.push(toRow(r.id, r.properties));
      cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
    } while (cursor);
    return rows.length ? rows : null;
  } catch (error) {
    // While refreshing a live site, throwing keeps the last good page.
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Could not read the site database, using content/.", (error as Error).message);
    return null;
  }
});

const PREFIX: Record<string, string> = {
  paragraph: "", heading_1: "## ", heading_2: "## ", heading_3: "### ",
  bulleted_list_item: "- ", numbered_list_item: "1. ", quote: "> ",
};

/** A post written inside its Notion page. Text blocks only (Notion image links expire). */
export async function pageHtml(pageId: string): Promise<string> {
  const notion = client();
  const out: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await notion.blocks.children.list({ block_id: pageId, start_cursor: cursor });
    for (const block of page.results as Props[]) {
      const value = block[block.type];
      if (block.type === "code") out.push("```\n" + value.rich_text.map((t: Rich) => t.plain_text).join("") + "\n```");
      else if (block.type in PREFIX) out.push(PREFIX[block.type] + rich(value.rich_text));
    }
    cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return out.join("\n\n");
}
