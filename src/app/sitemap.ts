import type { MetadataRoute } from "next";
import { productionSiteUrl } from "@/lib/site-config";
import { studioProjects } from "@/lib/studio-projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/projects", "/about", "/contact", "/careers", "/privacy",
    ...studioProjects.map(project => `/projects/${project.slug}`)];
  return paths.map(path => ({ url: new URL(path, productionSiteUrl).href }));
}
