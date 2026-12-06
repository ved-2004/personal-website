import type { Metadata } from "next";
import NewsList from "@/components/NewsList";

export const metadata: Metadata = { title: "News", description: "Dated updates.", alternates: { canonical: "/news" } };

export default function NewsPage() {
  return (
    <>
      <header className="page-head"><h1>News</h1></header>
      <NewsList />
    </>
  );
}
