import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

// Pre-build one static page per post in lib/posts.js (good for SEO + speed).
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Per-post SEO metadata.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: ["Muhammad Irfan"],
      tags: post.tags,
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
    },
  };
}

function ContentBlock({ block }) {
  if (block.type === "h2") {
    return <h2 className="text-[26px] font-bold mt-10 mb-3.5">{block.text}</h2>;
  }
  if (block.type === "list") {
    return (
      <ul className="grid gap-2.5 my-5">
        {block.items.map((item) => (
          <li
            key={item}
            className="text-ink-2 text-[17px] pl-[22px] relative before:content-[''] before:absolute before:left-0.5 before:top-[12px] before:w-[7px] before:h-[7px] before:rounded-sm before:bg-accent"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return <p className="text-ink-2 text-[17px] mb-[18px]">{block.text}</p>;
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: "Muhammad Irfan", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <article className="section-pad">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="wrap max-w-[760px]">
        <Link href="/blog" className="font-bold text-[15px] no-underline inline-block mb-8">
          ← All posts
        </Link>

        <p className="font-mono text-[12.5px] font-semibold text-accent mb-3.5">
          <time dateTime={post.date}>{formatDate(post.date).toUpperCase()}</time>
          {" · MUHAMMAD IRFAN"}
        </p>
        <h1 className="text-[clamp(32px,5vw,46px)] font-extrabold tracking-[-0.015em] mb-4">
          {post.title}
        </h1>
        <p className="text-muted text-[18px] mb-6">{post.description}</p>

        <ul className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-line" aria-label="Topics">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="text-[13px] font-semibold bg-soft border border-line text-ink-2 px-3 py-1 rounded-full"
            >
              {tag}
            </li>
          ))}
        </ul>

        {post.content.map((block, index) => (
          <ContentBlock key={index} block={block} />
        ))}

        <div className="mt-12 bg-accent-soft rounded-2xl px-6 py-5 text-ink-2 text-[15.5px]">
          <strong className="text-ink">About the author:</strong> Muhammad Irfan is a Data
          Analyst in Lahore with Amazon e-commerce experience since 2021, working with Python,
          SQL, Power BI and Excel.{" "}
          <Link href="/#contact" className="font-bold">
            Get in touch →
          </Link>
        </div>
      </div>
    </article>
  );
}
