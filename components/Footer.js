import Link from "next/link";
import { person } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const linkClass =
    "text-muted no-underline font-semibold text-[14.5px] px-3 py-[9px] rounded-[9px] hover:text-accent hover:bg-accent-soft";

  return (
    <footer className="border-t border-line py-[42px]">
      <div className="wrap flex flex-wrap gap-[18px] items-center justify-between">
        <p className="text-muted text-[14.5px]">
          <strong className="text-ink">Muhammad Irfan</strong> · Data Analyst · MS Excel · SQL ·
          Power BI · Python
          <br />© {year} Muhammad Irfan. Built to showcase real work, honestly presented.
        </p>
        <nav className="flex gap-1.5 flex-wrap" aria-label="Footer">
          <Link href="/#about" className={linkClass}>
            About
          </Link>
          <Link href="/#projects" className={linkClass}>
            Projects
          </Link>
          <Link href="/#experience" className={linkClass}>
            Experience
          </Link>
          <Link href="/blog" className={linkClass}>
            Blog
          </Link>
          <a href={person.linkedin} target="_blank" rel="noopener" className={linkClass}>
            LinkedIn
          </a>
          <a href={person.github} target="_blank" rel="noopener" className={linkClass}>
            GitHub
          </a>
          <Link href="/#home" className={linkClass}>
            Back to top ↑
          </Link>
        </nav>
      </div>
    </footer>
  );
}
