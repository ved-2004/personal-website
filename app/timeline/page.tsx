import type { Metadata } from "next";
import Timeline from "@/components/Timeline";
import { getIntro, getTimeline } from "@/lib/content";
import { formatRange } from "@/lib/format";

export const metadata: Metadata = {
  title: "Timeline",
  description: "Education and experience in one view.",
  alternates: { canonical: "/timeline" },
};

export default async function TimelinePage() {
  const rows = (await getTimeline()).map((t) => ({
    key: t.slug,
    type: t.type,
    year: t.start.slice(0, 4),
    when: t.when ?? formatRange(t.start, t.end),
    title: t.title,
    org: t.org,
    link: t.link,
    html: t.html,
  }));
  return (
    <>
      <header className="page-head">
        <h1>Timeline</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Timeline", "Education and experience, newest first.") }} />
      </header>
      <Timeline rows={rows} />
    </>
  );
}
