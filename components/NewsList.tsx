import { getNews } from "@/lib/content";
import { formatDate } from "@/lib/format";

export default async function NewsList({ limit }: { limit?: number }) {
  const items = (await getNews()).slice(0, limit);
  return (
    <ul className="rows">
      {items.map((n) => (
        <li className="row" key={n.slug}>
          <time className="meta" dateTime={n.date}>{formatDate(n.date)}</time>
          <p>{n.link ? <a href={n.link}>{n.body}</a> : n.body}</p>
        </li>
      ))}
    </ul>
  );
}
