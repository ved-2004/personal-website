"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/experience", "Experience"],
  ["/research", "Research"],
  ["/projects", "Projects"],
  ["/writing", "Writing"],
  ["/timeline", "Timeline"],
  ["/library", "Library"],
  ["/life", "Life"],
  ["/cv", "CV"],
] as const;

export default function NavBar({ showLife }: { showLife: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      <ul>
        {LINKS.filter(([href]) => showLife || href !== "/life").map(([href, label]) => (
          <li key={href}>
            <Link href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
