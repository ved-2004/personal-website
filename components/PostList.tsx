import Link from "next/link";
import { getPosts, type PostCollection } from "@/lib/content";
import { formatDate } from "@/lib/format";

function host(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default async function PostList({ collection }: { collection: PostCollection }) {
  const posts = await getPosts(collection);
  return (
    <ul className="rows">
      {posts.map((p) => (
        <li className="row" key={p.slug}>
          <span className="meta">{p.date ? <time dateTime={p.date}>{formatDate(p.date)}</time> : "Earlier"}</span>
          <div>
            <h2 className="item-title">
              {p.external ? <a href={p.external}>{p.title}</a> : <Link href={`/${collection}/${p.slug}`}>{p.title}</Link>}
            </h2>
            {p.summary && <p>{p.summary}</p>}
            {p.external && (
              <p className="note">
                On {host(p.external)}
                {p.also && <> · <a href={p.also.url}>{p.also.label}</a></>}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
