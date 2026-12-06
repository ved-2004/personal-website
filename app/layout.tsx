import type { Metadata, Viewport } from "next";
import { Newsreader, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import ThemeToggle from "@/components/ThemeToggle";
import { getPosts, getSite, SITE_URL } from "@/lib/content";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--f-newsreader", style: ["normal", "italic"] });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-plex" });
const fonts = `${newsreader.variable} ${plexMono.variable}`;

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: site.name, template: `%s · ${site.name}` },
    description: site.description,
    openGraph: { type: "website", siteName: site.name, locale: "en_US" },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Runs before first paint so the saved theme never flashes.
const boot = `(function(){var d=document.documentElement;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
var theme=get("theme");if(theme==="light"||theme==="dark")d.dataset.theme=theme;})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  const showLife = (await getPosts("life")).length > 0;
  const year = new Date().getFullYear();
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="masthead wrap">
          <Link href="/" className="wordmark">{site.name}</Link>
          <NavBar showLife={showLife} />
          <ThemeToggle />
        </header>
        <main id="main" className="wrap">{children}</main>
        <footer className="colophon wrap">
          <span>© {year} {site.name}</span>
          <span className="colophon-links">
            {site.links.filter((l) => l.url).map((l) => (
              <a key={l.label} href={l.url}>{l.label}</a>
            ))}
            <Link href="/news">News</Link>
          </span>
        </footer>
      </body>
    </html>
  );
}
