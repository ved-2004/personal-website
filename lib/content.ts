import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { getRows, pageHtml, type Row } from "./notion";

const ROOT = path.join(process.cwd(), "content");

export type Link = { label: string; url: string };

type Entry<T> = T & { slug: string; body: string; html: string };

function readEntry<T>(file: string): Entry<T> {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const body = content.trim();
  return {
    ...(data as T),
    slug: path.basename(file, ".md"),
    body,
    html: body ? (marked.parse(body) as string) : "",
  };
}

/** Every .md file in a folder. Files starting with "_" are templates and are skipped. */
function collection<T>(name: string): Entry<T>[] {
  const dir = path.join(ROOT, name);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => readEntry<T>(path.join(dir, f)));
}

function json<T>(name: string): T {
  return JSON.parse(fs.readFileSync(path.join(ROOT, name), "utf8")) as T;
}

const localSite = json<{
  name: string;
  url: string;
  identity: string;
  description: string;
  photo: string;
  email: string;
  links: Link[];
}>("site.json");

// These two stay in code. Everything else is editable in Notion.
export const SITE_URL = localSite.url;
export const SITE_PHOTO = localSite.photo;

export type News = { date: string; link?: string };
export type Research = {
  title: string;
  order: number;
  tier: "featured" | "compact";
  selected?: number;
  period: string;
  role?: string;
  short?: string;
  links?: Link[];
  figure?: { caption: string; rows: { label: string; pass1: number; pass8: number }[] };
};
export type Project = {
  title: string;
  order: number;
  group: "main" | "earlier";
  selected?: number;
  period?: string;
  role?: string;
  outcome: string;
  short?: string;
  links?: Link[];
};
export type TimelineType = "education" | "work";
export type TimelineItem = {
  type: TimelineType;
  title: string;
  org?: string;
  start: string;
  end?: string;
  when?: string;
  link?: string;
};
export type Post = {
  title: string;
  date?: string;
  summary?: string;
  external?: string;
  also?: Link;
  draft?: boolean;
};
export type PostCollection = "writing" | "life";
export type LibraryItem = {
  title: string;
  type: string;
  areas: string[];
  source?: string;
  year?: number;
  link?: string;
  status: "reading" | "queue" | "done" | "saved";
  progress?: number;
  favourite: boolean;
  note?: string;
};
export type Experience = {
  company: string;
  role: string;
  where: string;
  period: string;
  order: number;
  summary: string;
  stack?: string;
};
export type Publication = { authors: string; title: string; venue: string; url: string };
export type CvItem = { title: string; summary: string; url: string };

const safeUrl = (u?: string) => (u && /^(https?:\/\/|mailto:|\/)/.test(u) ? u : "");
const md = (text: string) => (text ? (marked.parse(text) as string) : "");
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const byOrder = (a: Row, b: Row) => (a.order ?? 999) - (b.order ?? 999);

/** "Label | url", one per line. */
const links = (text: string): Link[] =>
  text.split("\n").flatMap((line) => {
    const [label, url] = line.split("|").map((x) => x.trim());
    return safeUrl(url) ? [{ label, url }] : [];
  });

/** First line is the caption, then "label | pass@1 | pass@8". */
function figure(text: string): Research["figure"] {
  const [caption, ...lines] = text.split("\n").filter(Boolean);
  const rows = lines.flatMap((line) => {
    const [label, a, b] = line.split("|").map((x) => x.trim());
    return Number.isFinite(Number(a)) && Number.isFinite(Number(b)) ? [{ label, pass1: Number(a), pass8: Number(b) }] : [];
  });
  return rows.length ? { caption, rows } : undefined;
}

/** Rows of one section from Notion, or the files when Notion is not connected. */
async function from<T>(section: string, map: (r: Row) => T, local: () => T[]): Promise<T[]> {
  const rows = await getRows();
  return rows ? rows.filter((r) => r.section === section).sort(byOrder).map(map) : local();
}

const base = (r: Row) => ({ slug: slugify(r.name), body: r.body, html: md(r.body) });

export async function getSite() {
  const rows = await getRows();
  if (!rows) return localSite;
  const setting = (name: "Name" | "Identity" | "Description" | "Email", fallback: string) =>
    rows.find((r) => r.section === "Setting" && r.name === name)?.body || fallback;
  return {
    ...localSite,
    name: setting("Name", localSite.name),
    identity: setting("Identity", localSite.identity),
    description: setting("Description", localSite.description),
    email: setting("Email", localSite.email),
    links: rows.filter((r) => r.section === "Link").sort(byOrder).map((r) => ({ label: r.name, url: safeUrl(r.link) })),
  };
}

/** The text under a page heading, or the Home intro. */
export async function getIntro(page: string, fallback = "") {
  const rows = await getRows();
  if (!rows) return page === "Home" ? readEntry<object>(path.join(ROOT, "home.md")).html : md(fallback);
  return md(rows.find((r) => r.section === "Page" && r.name === page)?.body ?? "");
}

export async function getNow() {
  const [now] = await from("Now", (r) => ({ month: r.date, html: md(r.body) }), () => [
    readEntry<{ month: string }>(path.join(ROOT, "now.md")),
  ]);
  return now;
}

export const getNews = async () =>
  (
    await from<Entry<News>>(
      "News",
      (r) => ({ ...base(r), slug: r.id, body: r.name, date: r.date, link: safeUrl(r.link) || undefined }),
      () => collection<News>("news"),
    )
  ).sort((a, b) => String(b.date).localeCompare(String(a.date)));

export const getResearch = () =>
  from<Entry<Research>>(
    "Research",
    (r) => ({
      ...base(r),
      title: r.name,
      order: r.order ?? 999,
      tier: r.group === "featured" ? "featured" : "compact",
      selected: r.home,
      period: r.when,
      role: r.subtitle,
      short: r.summary,
      links: links(r.links),
      figure: figure(r.extra),
    }),
    () => collection<Research>("research").sort((a, b) => a.order - b.order),
  );

export const getProjects = () =>
  from<Entry<Project>>(
    "Project",
    (r) => ({
      ...base(r),
      title: r.name,
      order: r.order ?? 999,
      group: r.group === "main" ? "main" : "earlier",
      selected: r.home,
      period: r.when,
      role: r.subtitle,
      outcome: r.summary,
      short: r.extra || undefined,
      links: links(r.links),
    }),
    () => collection<Project>("projects").sort((a, b) => a.order - b.order),
  );

export const getExperience = () =>
  from<Entry<Experience>>(
    "Experience",
    (r) => ({
      ...base(r),
      company: r.name,
      role: r.subtitle,
      where: r.extra,
      period: r.when,
      order: r.order ?? 999,
      summary: r.summary,
      stack: r.stack || undefined,
    }),
    () => collection<Experience>("experience").sort((a, b) => a.order - b.order),
  );

export const getTimeline = async () =>
  (
    await from<Entry<TimelineItem>>(
      "Timeline",
      (r) => ({
        ...base(r),
        type: r.group === "education" ? "education" : "work",
        title: r.name,
        org: r.subtitle || undefined,
        start: r.date,
        end: r.end || undefined,
        when: r.when || undefined,
        link: safeUrl(r.link) || undefined,
      }),
      () => collection<TimelineItem>("timeline"),
    )
  ).sort((a, b) => b.start.localeCompare(a.start));

/** Newest first; undated posts go last. A post without a link is written in its Notion page. */
export async function getPosts(name: PostCollection) {
  const posts = await from<Entry<Post> & { pageId?: string }>(
    name === "writing" ? "Writing" : "Life",
    (r) => ({
      ...base(r),
      title: r.name,
      date: r.date || undefined,
      summary: r.summary || undefined,
      external: safeUrl(r.link) || undefined,
      also: links(r.links)[0],
      pageId: r.id,
    }),
    () => collection<Post>(name).filter((p) => !p.draft),
  );
  return posts.sort((a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")));
}

export const postHtml = async (post: { html: string; pageId?: string }) =>
  post.pageId ? md(await pageHtml(post.pageId)) : post.html;

/** The committed copy of the library, used when Notion is not connected. */
export const getLocalLibrary = (): LibraryItem[] =>
  collection<Omit<LibraryItem, "note">>("library").map((e) => ({
    title: e.title,
    type: e.type,
    areas: e.areas,
    source: e.source,
    year: e.year,
    link: e.link,
    status: e.status,
    progress: e.progress,
    favourite: e.favourite,
    note: e.body,
  }));

export const getPublications = () =>
  from<Publication>(
    "Publication",
    (r) => ({ title: r.name, authors: r.subtitle, venue: r.summary, url: safeUrl(r.link) }),
    () => json<Publication[]>("publications.json"),
  );

export const getHonors = () => from("Honor", (r) => r.name, () => json<string[]>("honors.json"));

export const getCv = () =>
  from<CvItem>(
    "CV",
    (r) => ({ title: r.name, summary: r.summary, url: safeUrl(r.link) }),
    () => [
      { title: "Research CV", summary: "Publications, research projects and teaching. For labs and faculty.", url: "" },
      { title: "Resume", summary: "One page on engineering experience. For hiring managers.", url: "" },
    ],
  );
