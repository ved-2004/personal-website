import { feed } from "@/lib/rss";

export const revalidate = 60;

export function GET() {
  return feed("life", "Life", "Non-technical posts, photos and things I care about.");
}
