import type { MetadataRoute } from "next";
import pages from "@/data/pages.json";
import { SITE } from "@/lib/data";

export const dynamic = "force-static";

// Every page, including the city pages that are no longer linked from the main menu.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(pages)].map(s => ({ url: `${SITE.domain}/${s ? s + "/" : ""}` }));
}
