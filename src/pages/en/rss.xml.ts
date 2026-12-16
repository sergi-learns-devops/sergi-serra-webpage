import type { APIRoute } from "astro";
import { buildRss } from "../../utils/rss";

export const GET: APIRoute = async ({ site }) => {
  const xml = await buildRss("en", site ?? new URL("https://sserra.dev"));
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
