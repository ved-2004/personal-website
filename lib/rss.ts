import { getPosts, getSite, SITE_URL, type PostCollection } from "./content";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function feed(collection: PostCollection, title: string, description: string) {
  const site = await getSite();
  const items = (await getPosts(collection))
    .map((p) => {
      const url = p.external ?? `${SITE_URL}/${collection}/${p.slug}`;
      return `<item><title>${esc(p.title)}</title><link>${esc(url)}</link><guid>${esc(url)}</guid>${
        p.date ? `<pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>` : ""
      }<description>${esc(p.summary ?? "")}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(
    `${site.name}: ${title}`,
  )}</title><link>${SITE_URL}/${collection}</link><description>${esc(description)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
