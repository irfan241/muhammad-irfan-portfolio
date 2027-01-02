"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "./icons";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#certifications", label: "Certifications" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // The inline script in app/layout.js sets the initial theme before paint;
  // here we just sync the toggle icon with it.
  useEffect(() => {
    setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") === "dark") {
      root.removeAttribute("data-theme");
      setIsDark(false);
      try {
        localStorage.setItem("theme", "light");
      } catch {}
    } else {
      root.setAttribute("data-theme", "dark");
      setIsDark(true);
      try {
        localStorage.setItem("theme", "dark");
      } catch {}
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line backdrop-blur-[14px] bg-[var(--nav)]">
      <div className="wrap relative flex items-center gap-[18px] min-h-[64px]">
        <Link
          href="/#home"
          aria-label="Muhammad Irfan, home"
          className="flex items-center gap-3 no-underline text-ink mr-auto py-1.5"
        >
          <span className="flex items-baseline gap-2.5">
            <b className="font-display text-[19px] leading-none">Muhammad Irfan</b>
            <span className="hidden sm:inline text-[12.5px] font-mono uppercase tracking-[0.08em] text-muted">Data Analyst</span>
          </span>
        </Link>

        <nav
          id="navLinks"
          aria-label="Main navigation"
          className={
            menuOpen
              ? "absolute top-[64px] left-0 right-0 flex flex-col items-stretch bg-bg border-b border-line shadow-card-sm px-5 pt-3 pb-[18px] md:static md:flex-row md:items-center md:gap-1 md:bg-transparent md:border-0 md:shadow-none md:p-0"
              : "hidden md:flex md:items-center md:gap-1"
          }
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-ink-2 no-underline font-medium text-base md:text-[14.5px] px-3.5 py-[13px] md:px-[11px] md:py-2 border-b-2 border-transparent hover:text-accent hover:border-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="w-10 h-10 rounded-[6px] border border-line bg-transparent text-ink cursor-pointer grid place-items-center flex-none hover:border-accent hover:text-accent"
        >
          <Icon name={isDark ? "sun" : "moon"} className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          className="md:hidden w-10 h-10 rounded-[6px] border border-line bg-transparent text-ink cursor-pointer grid place-items-center flex-none hover:border-accent hover:text-accent"
        >
          <Icon name="menu" className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
