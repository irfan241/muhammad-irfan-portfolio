// ---------------------------------------------------------------------------
// BLOG POSTS — add a new post by copying the sample object below and
// changing the fields. Newest posts can go at the top; the blog index
// sorts by date automatically.
//
// Each post needs:
//   slug        URL part, lowercase with hyphens, e.g. "my-first-post"
//               (the post will live at /blog/my-first-post)
//   title       Post title (also used for SEO)
//   description One or two sentences for search results and the blog index
//   date        "YYYY-MM-DD"
//   tags        Array of short topic labels
//   content     Array of blocks: { type: "h2", text: "..." } for a heading,
//               { type: "p", text: "..." } for a paragraph,
//               { type: "list", items: ["...", "..."] } for bullet points
// ---------------------------------------------------------------------------

export const posts = [
  {
    // SAMPLE POST — replace this with your first real article, or delete it
    // once you publish your own. It exists so the blog structure is visible.
    slug: "welcome-to-my-data-analytics-blog",
    title: "Welcome to My Data Analytics Blog",
    description:
      "A short introduction to this blog: what I will write about as a Data Analyst with an e-commerce background, learning Python, SQL, Power BI and Excel in public.",
    date: "2026-12-31",
    tags: ["Data Analytics", "Learning in Public"],
    content: [
      {
        type: "p",
        text: "Assalam-o-Alaikum, and welcome. I am Muhammad Irfan, a Data Analyst based in Lahore. Since 2021 I have worked with Amazon e-commerce and advertising data for UK-based brands, and since 2025 I have been building my technical skills in Python, SQL, Power BI and advanced Excel.",
      },
      { type: "h2", text: "Why I am starting this blog" },
      {
        type: "p",
        text: "Writing regularly forces me to understand a topic properly instead of just watching a tutorial. It also creates a public record of what I am learning, which helps recruiters and clients see how I think — not only which tools I list on a CV.",
      },
      { type: "h2", text: "What you can expect here" },
      {
        type: "list",
        items: [
          "Short, practical notes on Excel, SQL, Power BI and Python",
          "Lessons from analysing real advertising metrics such as ACoS, ROAS and conversion rate",
          "Walkthroughs of my portfolio projects and what I learned building them",
          "Honest reflections on moving from e-commerce operations into data analytics",
        ],
      },
      {
        type: "p",
        text: "This is a sample post that came with the website template. I will replace it with my first real article soon — one useful idea at a time, written in simple language.",
      },
    ],
  },
];

// Posts sorted newest first.
export function getAllPosts() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
