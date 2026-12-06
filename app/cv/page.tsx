import type { Metadata } from "next";
import { getCv, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "CV",
  description: "Research CV and resume.",
  alternates: { canonical: "/cv" },
};

export default async function CvPage() {
  const [items, site] = await Promise.all([getCv(), getSite()]);
  return (
    <>
      <header className="page-head">
        <h1>CV</h1>
      </header>
      <ul className="rows">
        {items.map((item) => (
          <li className="row" key={item.title}>
            <span className="meta">{item.url ? "Link" : "Coming soon"}</span>
            <div>
              <h2 className="item-title">{item.url ? <a href={item.url}>{item.title}</a> : item.title}</h2>
              <p>{item.summary}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="note">Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </>
  );
}
