import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { getIntro } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical posts on LLM post-training, agents and engineering.",
  alternates: { canonical: "/writing", types: { "application/rss+xml": "/writing/rss.xml" } },
};

export default async function WritingPage() {
  return (
    <>
      <header className="page-head">
        <h1>Writing</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Writing", "Learning, sharing and reflecting.") }} />
        <p><a href="/writing/rss.xml">RSS</a></p>
      </header>
      <PostList collection="writing" />
    </>
  );
}
