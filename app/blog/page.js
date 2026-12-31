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
        <div className="max-w-[720px] mb-12">
          <p className="font-mono text-[13px] font-semibold text-accent tracking-[0.06em] uppercase flex items-center gap-2.5 mb-3.5 before:content-[''] before:w-[30px] before:h-0.5 before:bg-accent before:rounded-sm">
            Blog
          </p>
          <h1
            id="blog-h"
            className="text-[clamp(30px,4vw,42px)] font-extrabold tracking-[-0.015em]"
          >
            Notes on data, written simply
          </h1>
          <p className="text-muted mt-3.5 text-[17px]">
            Short, practical posts on MS Excel, SQL, Power BI and Python, plus what analysing Amazon
            advertising data has taught me about business decisions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-[22px] max-w-[960px]">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-surface border border-line rounded-card p-[30px] shadow-card-sm transition duration-200 hover:-translate-y-[3px] hover:border-accent"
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
                    className="text-[13px] font-semibold bg-soft border border-line text-ink-2 px-3 py-1 rounded-full"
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
