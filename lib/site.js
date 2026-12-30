// Site-wide settings.
//
// SITE_URL is used for SEO metadata, the sitemap and robots.txt.
// After you deploy on Netlify, set the NEXT_PUBLIC_SITE_URL environment
// variable in Netlify (Site settings → Environment variables) to your real
// address, e.g. https://muhammad-irfan.netlify.app — or later to your
// custom domain. No code change is needed.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://muhammad-irfan.netlify.app";

export const person = {
  name: "Muhammad Irfan",
  role: "Data Analyst",
  location: "Lahore, Punjab, Pakistan",
  email: "mirfan120kp@gmail.com",
  phoneDisplay: "+92 300 7656083",
  phoneHref: "tel:+923007656083",
  linkedin: "https://www.linkedin.com/in/mirfan120/",
  github: "https://github.com/irfan241",
};
