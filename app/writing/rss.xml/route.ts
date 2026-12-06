import { feed } from "@/lib/rss";

export const revalidate = 60;

export function GET() {
  return feed("writing", "Writing", "Technical posts on LLM post-training, agents and engineering.");
}
