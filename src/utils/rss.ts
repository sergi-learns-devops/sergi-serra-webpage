/**
 * Construye el feed RSS de un idioma a partir de la colección del blog.
 *
 * Sin dependencias externas: XML de RFC 822/2822 a mano con escape correcto.
 */
import { getCollection, type CollectionEntry } from "astro:content";
import { localizedPath, type Lang } from "../i18n/ui";

const BCP47: Record<Lang, string> = { es: "es-ES", ca: "ca-ES", en: "en-US" };

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** RFC 822: "Mon, 01 Jan 2024 10:00:00 GMT". */
function rfc822(date: Date): string {
  return date.toUTCString();
}

export async function buildRss(lang: Lang, site: URL): Promise<string> {
  const posts = (await getCollection("blog", ({ data }) => data.lang === lang && !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const blogHref = `${new URL(localizedPath(lang, "blog"), site).href}`;
  const items = posts
    .map((post: CollectionEntry<"blog">) => {
      const slug = post.id.split("/").pop() ?? post.id;
      const url = new URL(`${localizedPath(lang, `blog/${slug}`)}/`, site).href;
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.data.description)}</description>
      <pubDate>${rfc822(post.data.pubDate)}</pubDate>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sergi Serra — Blog</title>
    <link>${blogHref}</link>
    <atom:link href="${new URL(localizedPath(lang, "rss.xml"), site).href}" rel="self" type="application/rss+xml" />
    <description>Blog de Sergi Serra</description>
    <language>${BCP47[lang]}</language>
    <lastBuildDate>${rfc822(new Date())}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}
