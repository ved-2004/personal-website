import type { Metadata } from "next";
import LibraryGrid from "@/components/LibraryGrid";
import { getIntro } from "@/lib/content";
import { getLibrary } from "@/lib/library";

export const metadata: Metadata = {
  title: "Library",
  description: "Papers, books, blogs and other things I am reading, have read or keep going back to.",
  alternates: { canonical: "/library" },
};

export const revalidate = 60;

export default async function LibraryPage() {
  const items = await getLibrary();
  return (
    <>
      <header className="page-head">
        <h1>Library</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Library", "What I am reading, have read and keep going back to.") }} />
      </header>
      <LibraryGrid items={items} />
    </>
  );
}
