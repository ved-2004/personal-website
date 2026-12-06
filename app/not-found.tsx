import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-head">
      <h1>Page not found</h1>
      <p><Link href="/">Go to the home page</Link></p>
    </header>
  );
}
