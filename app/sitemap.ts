import type { MetadataRoute } from "next";
import { getLog } from "@/lib/log";
import { navigation, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/rockets/jd-1", "/checklist", ...navigation.map(({ href }) => href)];
  const entries = await getLog();
  return [
    ...pages.map((href) => ({ url: new URL(href, site.url).href })),
    ...entries.map(({ slug, date }) => ({ url: new URL(`/log/${slug}`, site.url).href, lastModified: date })),
  ];
}
