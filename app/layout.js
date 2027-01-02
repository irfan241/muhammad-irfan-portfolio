import { JetBrains_Mono, Public_Sans, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { SITE_URL, person } from "@/lib/site";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// SEO metadata — natural wording, no keyword stuffing.
// metadataBase uses SITE_URL (see lib/site.js): set NEXT_PUBLIC_SITE_URL
// on Netlify to your real address after deploying.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muhammad Irfan | Data Analyst | MS Excel, SQL, Power BI & Python",
    template: "%s | Muhammad Irfan, Data Analyst",
  },
  description:
    "Muhammad Irfan is a Lahore-based Data Analyst with e-commerce and Amazon advertising experience since 2021, working with MS Excel, SQL, Power BI and Python to turn business data into clear decisions.",
  authors: [{ name: "Muhammad Irfan" }],
  creator: "Muhammad Irfan",
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "en_PK",
    url: SITE_URL,
    siteName: "Muhammad Irfan, Data Analyst",
    title: "Muhammad Irfan, Data Analyst",
    description:
      "Business-oriented Data Analyst combining Amazon e-commerce experience with MS Excel, SQL, Power BI and Python.",
  },
  twitter: {
    card: "summary",
    title: "Muhammad Irfan, Data Analyst",
    description: "MS Excel · SQL · Power BI · Python · Business Intelligence · Predictive Analytics",
  },
  alternates: { canonical: "/" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

// Structured data so search engines understand who this page is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Irfan",
  jobTitle: "Data Analyst",
  url: SITE_URL,
  email: `mailto:${person.email}`,
  telephone: "+923007656083",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Agriculture Faisalabad",
  },
  knowsAbout: [
    "Python",
    "SQL",
    "Power BI",
    "Microsoft Excel",
    "Business Intelligence",
    "Predictive Analytics",
    "Amazon PPC",
    "E-commerce Analytics",
  ],
  sameAs: [person.linkedin, person.github],
};

// Runs before first paint: applies the saved theme, or the visitor's
// system preference, so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${serif.variable} ${publicSans.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
