import type { Link } from "@/lib/content";

export default function Links({ links, context }: { links?: Link[]; context?: string }) {
  const shown = links?.filter((l) => l.url) ?? [];
  if (!shown.length) return null;
  return (
    <ul className="links">
      {shown.map((l) => (
        <li key={l.url}>
          <a href={l.url}>
            {l.label}
            {context && <span className="sr-only">: {context}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
