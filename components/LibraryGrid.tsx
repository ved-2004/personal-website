"use client";

import { useState } from "react";
import type { LibraryItem } from "@/lib/content";

const TYPE_LABELS: Record<string, string> = { Paper: "Research paper", "Article / Blog": "Blog" };
const label = (type: string) => TYPE_LABELS[type] ?? type;
const STATUS_LABELS: Record<string, string> = { reading: "Currently reading", queue: "On my reading list", done: "Read" };

const SHELVES = [
  ["reading", "Currently reading"],
  ["queue", "On my reading list"],
  ["done", "Read"],
  ["favourite", "Favourites"],
] as const;

function Chips({ name, options, value, onChange }: {
  name: string;
  options: readonly (readonly [string, string])[];
  value: string;
  onChange: (v: string) => void;
}) {
  if (!options.length) return null;
  return (
    <div className="filters" role="group" aria-label={name}>
      <span className="filter-name" aria-hidden="true">{name}</span>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(value === id ? "" : id)}>
          {text}
        </button>
      ))}
    </div>
  );
}

export default function LibraryGrid({ items }: { items: LibraryItem[] }) {
  const [query, setQuery] = useState("");
  const [shelf, setShelf] = useState("");
  const [type, setType] = useState("");
  const [area, setArea] = useState("");

  const types = [...new Set(items.map((i) => i.type))].sort().map((t) => [t, label(t)] as const);
  const areas = [...new Set(items.flatMap((i) => i.areas))].sort().map((a) => [a, a] as const);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  const shown = items.filter((i) => {
    if (shelf === "favourite" && !i.favourite) return false;
    if (shelf && shelf !== "favourite" && i.status !== shelf) return false;
    if (type && i.type !== type) return false;
    if (area && !i.areas.includes(area)) return false;
    const haystack = [i.title, i.source, i.note, label(i.type), ...i.areas, i.year].join(" ").toLowerCase();
    return words.every((w) => haystack.includes(w));
  });

  return (
    <>
      <div className="library-tools">
        <label className="search">
          <span className="sr-only">Search the library</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, author or topic" />
        </label>
        <Chips name="Shelf" options={SHELVES} value={shelf} onChange={setShelf} />
        <Chips name="Type" options={types} value={type} onChange={setType} />
        <Chips name="Topic" options={areas} value={area} onChange={setArea} />
      </div>
      <p className="meta count" role="status">{shown.length} of {items.length}</p>
      {shown.length === 0 && <p>{shelf === "favourite" && !query ? "No favourites marked yet." : "Nothing matches."}</p>}
      <ul className="tiles">
        {shown.map((i) => (
          <li className="tile" key={i.title}>
            <p className="meta">{label(i.type)}{i.year ? ` · ${i.year}` : ""}</p>
            <h2 className="tile-title">{i.link ? <a href={i.link}>{i.title}</a> : i.title}</h2>
            {i.source && <p className="note">{i.source}</p>}
            {i.note && <p className="tile-note">{i.note}</p>}
            {i.progress !== undefined && (
              <p className="progress">
                <progress value={i.progress} max={100} aria-label={`Progress on ${i.title}`} />
                <span className="meta">{i.progress}%</span>
              </p>
            )}
            <ul className="tags">
              {STATUS_LABELS[i.status] && <li className="tag strong">{STATUS_LABELS[i.status]}</li>}
              {i.favourite && <li className="tag strong">Favourite</li>}
              {i.areas.map((a) => <li className="tag" key={a}>{a}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
