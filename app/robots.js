import { SITE_URL } from "@/lib/site";

// Generates /robots.txt — allow indexing and point crawlers to the sitemap.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
