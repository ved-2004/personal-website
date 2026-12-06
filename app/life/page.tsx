import type { Metadata } from "next";
import Image from "next/image";
import PostList from "@/components/PostList";
import { getIntro, getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Life",
  description: "Non-technical posts, photos and things I care about.",
  alternates: { canonical: "/life", types: { "application/rss+xml": "/life/rss.xml" } },
};

export default async function LifePage() {
  const posts = await getPosts("life");
  return (
    <>
      <header className="page-head">
        <h1>Life</h1>
        <div dangerouslySetInnerHTML={{ __html: await getIntro("Life", "Non-technical posts, photos and things I care about.") }} />
        <p><a href="/life/rss.xml">RSS</a></p>
      </header>
      <figure className="photo">
        <Image src="/photos/hollywood.jpg" alt="Ved sitting on a rock with the Hollywood sign on the hills behind" width={1024} height={768} sizes="(max-width: 760px) 100vw, 720px" />
        <figcaption>Los Angeles.</figcaption>
      </figure>
      {posts.length ? <PostList collection="life" /> : <p className="note">First posts coming soon.</p>}
    </>
  );
}
