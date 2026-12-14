import type { MetadataRoute } from "next";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about/", "/contact/", "/projects/", ...projects.map(({ slug }) => `/projects/${slug}/`)]
    .map((path) => ({ url: new URL(path, profile.site).href }));
}
