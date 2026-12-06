import type { MetadataRoute } from "next";
import { getPosts, SITE_URL } from "@/lib/content";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/experience", "/research", "/projects", "/writing", "/timeline", "/library", "/news", "/cv"];
  if ((await getPosts("life")).length) pages.push("/life");
  for (const c of ["writing", "life"] as const) {
    for (const p of await getPosts(c)) if (!p.external) pages.push(`/${c}/${p.slug}`);
  }
  return pages.map((p) => ({ url: `${SITE_URL}${p}` }));
}
