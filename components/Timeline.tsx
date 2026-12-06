"use client";

import { useState } from "react";

export type Row = {
  key: string;
  type: string;
  year: string;
  when: string;
  title: string;
  org?: string;
  link?: string;
  html: string;
};

const FILTERS = [
  ["all", "All"],
  ["work", "Experience"],
  ["education", "Education"],
] as const;

export default function Timeline({ rows }: { rows: Row[] }) {
  const [filter, setFilter] = useState("all");
  const shown = rows.filter((r) => filter === "all" || r.type === filter);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by type">
        {FILTERS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <ol className="timeline">
        {shown.map((r, i) => (
          <li key={r.key} data-type={r.type}>
            <span className={r.year === shown[i - 1]?.year ? "year repeat" : "year"}>{r.year}</span>
            <div className="entry">
              <div>
                <p className="meta">{r.when} · <span>{r.type === "work" ? "Experience" : "Education"}</span></p>
                <h2 className="item-title">{r.link ? <a href={r.link}>{r.title}</a> : r.title}</h2>
                {r.org && <p className="note">{r.org}</p>}
              </div>
              {r.html && <div className="body" dangerouslySetInnerHTML={{ __html: r.html }} />}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
