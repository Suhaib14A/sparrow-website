import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about-dr-zaid-mazhar-syed/",
    "/services/",
    ...services.map((s) => `/services/${s.slug}/`),
    "/contact/",
    "/how-to-book/",
    "/book/",
    "/privacy-policy/",
  ].map((path) => ({ url: absolute(path) }));
}
