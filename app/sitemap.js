import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

// Generates /sitemap.xml automatically, including every blog post.
// Add the sitemap URL in Google Search Console after deploying.
export default function sitemap() {
  const staticPages = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const postPages = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...postPages];
}
