import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog",
  description:
    "Notes on data analytics by Muhammad Irfan: MS Excel, SQL, Power BI, Python and lessons from Amazon e-commerce advertising data, written in simple language.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: "Blog | Muhammad Irfan, Data Analyst",
    description:
      "Notes on data analytics by Muhammad Irfan: MS Excel, SQL, Power BI, Python and lessons from Amazon e-commerce advertising data.",
    url: "/blog",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section aria-labelledby="blog-h" className="section-pad">
      <div className="wrap">
        <div className="reveal border-t-2 border-ink pt-6 mb-12 max-w-[820px]">
          <p className="font-mono text-[12.5px] text-accent tracking-[0.12em] uppercase mb-3">
            Blog
          </p>
          <h1
            id="blog-h"
            className="text-[clamp(30px,4vw,42px)] tracking-[-0.01em]"
          >
            Notes on data, written simply
          </h1>
          <p className="text-muted mt-3.5 text-[17px]">
            Short, practical posts on MS Excel, SQL, Power BI and Python, plus what analysing Amazon
            advertising data has taught me about business decisions.
          </p>
        </div>

        <div className="max-w-[820px]">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="reveal border-t border-line py-7 first:border-t-0 first:pt-0"
            >
              <p className="font-mono text-[12.5px] font-semibold text-accent mb-3">
                <time dateTime={post.date}>{formatDate(post.date).toUpperCase()}</time>
              </p>
              <h2 className="text-[21px] mb-2.5">
                <Link href={`/blog/${post.slug}`} className="text-ink no-underline hover:text-accent">
                  {post.title}
                </Link>
              </h2>
              <p className="text-muted text-[15px] mb-[18px]">{post.description}</p>
              <ul className="flex flex-wrap gap-2 mb-5" aria-label="Topics">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-[13px] font-medium border border-line text-ink-2 px-3 py-1 rounded-[4px]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <Link href={`/blog/${post.slug}`} className="font-bold text-[15px] no-underline">
                Read post →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
