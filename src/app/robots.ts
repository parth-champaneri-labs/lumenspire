import type { MetadataRoute } from "next";
import { productionSiteUrl } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", productionSiteUrl).href,
  };
}
