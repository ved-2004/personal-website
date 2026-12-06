import { notFound } from "next/navigation";
import { getPosts, postHtml, type PostCollection } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const postParams = async (collection: PostCollection) =>
  (await getPosts(collection))
    .filter((p) => !p.external)
    .map((p) => ({ slug: p.slug }));

export const findPost = async (collection: PostCollection, slug: string) =>
  (await getPosts(collection)).find((p) => p.slug === slug && !p.external);

export default async function PostPage({ collection, slug }: { collection: PostCollection; slug: string }) {
  const post = await findPost(collection, slug);
  if (!post) notFound();
  return (
    <article className="prose">
      <h1>{post.title}</h1>
      {post.date && <p className="note"><time dateTime={post.date}>{formatDate(post.date)}</time></p>}
      <div dangerouslySetInnerHTML={{ __html: await postHtml(post) }} />
    </article>
  );
}
