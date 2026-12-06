import type { Metadata } from "next";
import Links from "@/components/Links";
import Section from "@/components/Section";
import { getIntro, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I have built outside internships: RunPaper, hackathon builds and earlier work.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <header className="page-head">
        <h1>Projects</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Projects", "Things I have built outside internships.") }} />
      </header>

      {projects.filter((p) => p.group === "main").map((p) => (
        <article className="study" id={p.slug} key={p.slug}>
          <p className="meta">{p.period}</p>
          <div>
            <h2>{p.title}</h2>
            {p.role && <p className="note">{p.role}</p>}
            <p className="outcome">{p.outcome}</p>
            <div className="body" dangerouslySetInnerHTML={{ __html: p.html }} />
            <Links links={p.links} context={p.title} />
          </div>
        </article>
      ))}

      <Section title="More builds">
        <ul className="tiles">
          {projects.filter((p) => p.group === "earlier").map((p) => (
            <li className="tile" id={p.slug} key={p.slug}>
              <p className="meta">{p.period}</p>
              <h3 className="item-title">{p.title}</h3>
              <p>{p.outcome}</p>
              <Links links={p.links} context={p.title} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
