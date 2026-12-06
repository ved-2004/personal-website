import type { Metadata } from "next";
import Section from "@/components/Section";
import { getExperience, getHonors, getIntro } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description: "Software engineering internships at Amani Dental, Caisson Ventures, Zanskar Research and Google.",
  alternates: { canonical: "/experience" },
};

export default async function ExperiencePage() {
  const experience = await getExperience();
  const honors = await getHonors();
  return (
    <>
      <header className="page-head">
        <h1>Experience</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Experience", "Software engineering internships, newest first.") }} />
      </header>

      {experience.map((e) => (
        <article className="study wide" id={e.slug} key={e.slug}>
          <p className="meta">{e.period}</p>
          <div>
            <h2>{e.company}</h2>
            <p className="note">{e.role} · {e.where}</p>
            <div className="body" dangerouslySetInnerHTML={{ __html: e.html }} />
            {e.stack && <p className="meta stack">{e.stack}</p>}
          </div>
        </article>
      ))}

      <Section title="Honors">
        <ul className="plain">
          {honors.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </Section>
    </>
  );
}
