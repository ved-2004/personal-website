import Image from "next/image";
import Link from "next/link";
import NewsList from "@/components/NewsList";
import Section from "@/components/Section";
import { getExperience, getHonors, getIntro, getNow, getProjects, getResearch, getSite, SITE_PHOTO } from "@/lib/content";
import { formatDate } from "@/lib/format";

const bySelected = <T extends { selected?: number }>(items: T[]) =>
  items.filter((i) => i.selected).sort((a, b) => a.selected! - b.selected!);

export default async function HomePage() {
  const [site, intro, now, experience, research, projects, honors] = await Promise.all([
    getSite(), getIntro("Home"), getNow(), getExperience(), getResearch(), getProjects(), getHonors(),
  ]);
  return (
    <>
      <div className="hero">
        <div>
          <h1>{site.name}</h1>
          <p className="identity">{site.identity}</p>
          <div className="intro" dangerouslySetInnerHTML={{ __html: intro }} />
          <ul className="links hero-links">
            {site.links.filter((l) => l.url).map((l) => (
              <li key={l.label}><a href={l.url}>{l.label}</a></li>
            ))}
          </ul>
        </div>
        <Image className="portrait" src={SITE_PHOTO} alt={`Portrait of ${site.name}`} width={720} height={960} sizes="(max-width: 640px) 120px, 220px" priority />
      </div>

      <div className="columns">
        {now && (
          <Section title={`Now, ${formatDate(now.month)}`}>
            <div className="plain-list" dangerouslySetInnerHTML={{ __html: now.html }} />
          </Section>
        )}
        <Section title="News" more={{ href: "/news", label: "All news" }}>
          <NewsList limit={3} />
        </Section>
      </div>

      <div className="columns">
        <Section title="Engineering" more={{ href: "/experience", label: "All experience" }}>
          <ul className="rows">
            {experience.slice(0, 4).map((e) => (
              <li className="row" key={e.slug}>
                <span className="meta">{e.period}</span>
                <div>
                  <h3 className="item-title"><Link href={`/experience#${e.slug}`}>{e.company}</Link></h3>
                  <p>{e.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Research" more={{ href: "/research", label: "All research" }}>
          <ul className="rows">
            {bySelected(research).map((r) => (
              <li className="row" key={r.slug}>
                <span className="meta">{r.period}</span>
                <div>
                  <h3 className="item-title"><Link href={`/research#${r.slug}`}>{r.title}</Link></h3>
                  <p>{r.short}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section title="Projects" more={{ href: "/projects", label: "All projects" }}>
        <ul className="tiles">
          {bySelected(projects).map((p) => (
            <li className="tile" key={p.slug}>
              <p className="meta">{p.period}</p>
              <h3 className="item-title"><Link href={`/projects#${p.slug}`}>{p.title}</Link></h3>
              <p>{p.short ?? p.outcome}</p>
            </li>
          ))}
        </ul>
      </Section>

      {honors.length > 0 && (
        <Section title="Honors">
          <ul className="plain">
            {honors.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </Section>
      )}
    </>
  );
}
