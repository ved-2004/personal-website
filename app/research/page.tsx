import type { Metadata } from "next";
import HeadroomChart from "@/components/HeadroomChart";
import Links from "@/components/Links";
import Section from "@/components/Section";
import { getIntro, getPublications, getResearch } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research",
  description: "RL with verifiable rewards for text-to-SQL, self-reflection in LLMs, efficient RL and GPU systems.",
  alternates: { canonical: "/research" },
};

export default async function ResearchPage() {
  const items = await getResearch();
  const publications = await getPublications();
  return (
    <>
      <header className="page-head">
        <h1>Research</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Research", "What RL post-training changes inside a model, when a model should trust its own answer, and how to make learning and perception systems run within their compute budget.") }} />
      </header>

      {items.filter((r) => r.tier === "featured").map((r) => (
        <article className="study" id={r.slug} key={r.slug}>
          <p className="meta">{r.period}</p>
          <div className={r.figure ? "with-figure" : "split"}>
            <div>
              <h2>{r.title}</h2>
              <p className="note">{r.role}</p>
              <div className="body" dangerouslySetInnerHTML={{ __html: r.html }} />
              <Links links={r.links} context={r.title} />
            </div>
            {r.figure && <HeadroomChart figure={r.figure} />}
          </div>
        </article>
      ))}

      <Section title="Other work">
        <ul className="tiles two">
          {items.filter((r) => r.tier === "compact").map((r) => (
            <li className="tile" id={r.slug} key={r.slug}>
              <span className="meta">{r.period}</span>
              <div>
                <h3 className="item-title">{r.title}</h3>
                {r.role && <p className="note">{r.role}</p>}
                <div dangerouslySetInnerHTML={{ __html: r.html }} />
                <Links links={r.links} context={r.title} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Publications and manuscripts">
        <ol className="pubs">
          {publications.map((p) => (
            <li key={p.title}>
              <p>{p.authors.replace(/\.$/, "")}. {p.url ? <a href={p.url}>{p.title}</a> : <cite>{p.title}</cite>}.</p>
              <p className="note">{p.venue}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
