# Muhammad Irfan — Data Analyst Portfolio

Personal portfolio website of **Muhammad Irfan**, a Data Analyst based in Lahore, Pakistan, with Amazon e-commerce and advertising experience since 2021. Built with **Next.js (App Router)** and **Tailwind CSS**, with a blog ready for regular posts and SEO set up from the start.

- **Live sections:** Hero, About, Skills, Projects, Experience, Certifications & Education, Contact, Blog
- **Design:** white / very-light background, dark navy typography, blue accent, rounded cards, dark-mode toggle, fully responsive
- **SEO:** page metadata, OpenGraph/Twitter cards, Person + BlogPosting structured data (JSON-LD), automatic `sitemap.xml` and `robots.txt`, semantic headings, no keyword stuffing

## Run it on your computer

You need [Node.js](https://nodejs.org) version 20 or newer.

```bash
npm install     # download the packages (first time only)
npm run dev     # start the local website
```

Then open http://localhost:3000 in your browser. The page refreshes automatically when you edit a file.

To check the production version before deploying:

```bash
npm run build   # creates the optimised production build
npm start       # serves that build locally
```

## Where to edit things

| What you want to change | File |
| --- | --- |
| Skills, projects, experience, certifications | `lib/data.js` |
| Blog posts | `lib/posts.js` |
| Email, phone, LinkedIn, GitHub, site URL | `lib/site.js` |
| Colours and fonts | `app/globals.css` and `tailwind.config.js` |
| Page sections (layout/design) | `components/` folder |
| SEO title and description | `app/layout.js` |

### Add a blog post

Open `lib/posts.js` and copy the sample post object. Change:

- `slug` — the URL part, e.g. `"sql-joins-explained"` → the post lives at `/blog/sql-joins-explained`
- `title`, `description` (used in Google results), `date` (`"YYYY-MM-DD"`), `tags`
- `content` — a list of blocks: `{ type: "h2", text: "..." }` for a heading, `{ type: "p", text: "..." }` for a paragraph, `{ type: "list", items: [...] }` for bullet points

The blog index, the post page, its SEO metadata and the sitemap update automatically. Delete the sample welcome post once your first real post is published.

### Replace the photo placeholder

1. Put your professional photo in the `public` folder, e.g. `public/profile.jpg`
2. In `components/Hero.js`, follow the `TODO` comment: replace the placeholder panel with a Next.js `<Image>` pointing to `/profile.jpg`

### Fill in the project placeholders

In `lib/data.js`, each project has `findings`, `recommendations` and `demoNote` fields with `[placeholder]` text. Replace them with your real findings, recommendations and live-demo links. Nothing on the site invents results — only add numbers you have actually measured.

## Deploy free on Netlify (from GitHub)

1. Upload this project to your GitHub repository (`irfan241/muhammad-irfan-portfolio`). Upload the **contents** of this folder (including `package.json`), not `node_modules` or `.next` — the `.gitignore` file already excludes them.
2. Go to [netlify.com](https://www.netlify.com) and sign in (you can sign in with GitHub).
3. Click **Add new site → Import an existing project → GitHub**, and choose the `muhammad-irfan-portfolio` repository.
4. Netlify detects Next.js automatically — keep the default build settings and click **Deploy**. No settings need changing.
5. Your site goes live at an address like `https://muhammad-irfan.netlify.app`. You can rename it under **Site settings → Change site name**.
6. **Important for SEO:** in Netlify go to **Site settings → Environment variables** and add `NEXT_PUBLIC_SITE_URL` = your real site address (no trailing slash). Then trigger a redeploy (**Deploys → Trigger deploy**). This makes the sitemap, robots.txt and social-share metadata use the correct URL.
7. After that, every time you push a change to GitHub (for example a new blog post), Netlify rebuilds and publishes the site automatically.

Optional but recommended: add the site to [Google Search Console](https://search.google.com/search-console), verify ownership, and submit `https://your-site-address/sitemap.xml` so Google indexes your pages and blog posts.

## Attach a custom domain later

You do **not** need a new website. When you buy a domain:

1. In Netlify: **Domain management → Add a domain** and enter your domain.
2. At the company where you bought the domain, add the DNS records Netlify shows you (or switch to Netlify DNS nameservers).
3. Netlify issues a free SSL certificate automatically.
4. Set the custom domain as the **primary domain** — the old `netlify.app` address will redirect to it.
5. Update `NEXT_PUBLIC_SITE_URL` in Netlify to the new domain and redeploy, then update your LinkedIn and GitHub links.

## Notes

- The contact form opens the visitor's email app with a prefilled message (`mailto:`). There is no backend, so no message is stored anywhere.
- Dark mode follows the visitor's system setting first, and the toggle in the header remembers their choice.
