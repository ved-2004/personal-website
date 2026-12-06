// The Library reads the Notion "Resources" database when NOTION_TOKEN is set, and
// the files in content/library/ otherwise. Only rows ticked "On site" or "Favourite" are fetched.
// For those rows only the fields mapped below are ever read.
import { Client } from "@notionhq/client";
import { getLocalLibrary, type LibraryItem } from "./content";

const DATA_SOURCE = process.env.NOTION_LIBRARY_ID ?? "cea76c48-d45e-4bc9-965b-c0e8b8e63af5";
export const REVALIDATE_SECONDS = 60;

type Props = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const text = (p: Props | undefined): string =>
  ((p?.title ?? p?.rich_text ?? []) as { plain_text: string }[])
    .map((t) => t.plain_text)
    .join("")
    .replace(/\s*\u2014\s*/g, ", ")
    .trim();

function toItem(p: Props): LibraryItem {
  const status = p.Status?.select?.name;
  return {
    title: text(p.Title),
    type: p.Type?.select?.name ?? "Other",
    areas: (p.Area?.multi_select ?? []).map((o: { name: string }) => o.name),
    source: text(p.Source),
    year: p.Year?.number ?? undefined,
    link: p.Link?.url ?? undefined,
    status: status === "Now" ? "reading" : status === "Queue" ? "queue" : status === "Done" ? "done" : "saved",
    progress:
      status === "Now" && p.Progress?.number > 0 ? Math.min(100, Math.round(p.Progress.number)) : undefined,
    favourite: Boolean(p.Favourite?.checkbox),
    note: text(p.Takeaway),
  };
}

async function fromNotion(token: string): Promise<LibraryItem[]> {
  const notion = new Client({
    auth: token,
    notionVersion: "2025-09-03",
    fetch: (url, init) => fetch(url, { ...(init as RequestInit), next: { revalidate: REVALIDATE_SECONDS } }),
  });
  const items: LibraryItem[] = [];
  let cursor: string | undefined;
  do {
    const page = await notion.dataSources.query({
      data_source_id: DATA_SOURCE,
      filter: {
        or: [
          { property: "On site", checkbox: { equals: true } },
          { property: "Favourite", checkbox: { equals: true } },
        ],
      },
      start_cursor: cursor,
    });
    for (const row of page.results) if ("properties" in row) items.push(toItem(row.properties));
    cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return items.filter((i) => i.title);
}

const ORDER = { reading: 0, queue: 2, done: 3, saved: 4 };
const rank = (i: LibraryItem) => (i.status !== "reading" && i.favourite ? 1 : ORDER[i.status]);

export async function getLibrary(): Promise<LibraryItem[]> {
  let items: LibraryItem[] = [];
  const token = process.env.NOTION_TOKEN;
  if (token) {
    try {
      items = await fromNotion(token);
    } catch (error) {
      // While refreshing a live site, throwing keeps the last good page.
      const refreshing = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
      if (refreshing) throw error;
      console.warn("Library: could not read Notion, using content/library/.", (error as Error).message);
    }
  }
  if (!items.length) items = getLocalLibrary();
  return items.sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title));
}
