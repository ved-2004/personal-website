import Link from "next/link";

export default function Section({
  title,
  id,
  more,
  children,
}: {
  title: string;
  id?: string;
  more?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section className="sec" id={id}>
      <div className="sec-head">
        <h2>{title}</h2>
        {more && <Link href={more.href} className="more">{more.label}</Link>}
      </div>
      <div className="sec-body">{children}</div>
    </section>
  );
}
