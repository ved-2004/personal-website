import type { Metadata } from "next";
import PostPage, { findPost, postParams } from "@/components/PostPage";

type Props = { params: Promise<{ slug: string }> };

// Posts added in Notion after a deploy are rendered on first visit.
export function generateStaticParams() {
  return postParams("life");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await findPost("life", slug);
  return post ? { title: post.title, description: post.summary, alternates: { canonical: `/life/${slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <PostPage collection="life" slug={slug} />;
}
