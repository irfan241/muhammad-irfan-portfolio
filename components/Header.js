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
      <div className="wrap relative flex items-center gap-[18px] min-h-[72px]">
        <Link
          href="/#home"
          aria-label="Muhammad Irfan — home"
          className="flex items-center gap-3 no-underline text-ink mr-auto py-1.5"
        >
          <span
            aria-hidden="true"
            className="relative grid place-items-center w-11 h-11 rounded-xl bg-navy text-white font-display font-extrabold text-base flex-none after:content-[''] after:absolute after:left-2.5 after:right-2.5 after:bottom-[7px] after:h-[3px] after:rounded-sm after:bg-accent"
          >
            MI
          </span>
          <span>
            <b className="font-display text-[17px] block leading-[1.2]">Muhammad Irfan</b>
            <span className="text-[12.5px] text-muted block leading-[1.2]">Data Analyst</span>
          </span>
        </Link>

        <nav
          id="navLinks"
          aria-label="Main navigation"
          className={
            menuOpen
              ? "absolute top-[72px] left-0 right-0 flex flex-col items-stretch bg-bg border-b border-line shadow-card-sm px-5 pt-3 pb-[18px] md:static md:flex-row md:items-center md:gap-1 md:bg-transparent md:border-0 md:shadow-none md:p-0"
              : "hidden md:flex md:items-center md:gap-1"
          }
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-ink-2 no-underline font-semibold text-base md:text-[15px] px-3.5 py-[13px] md:px-[13px] md:py-2.5 rounded-[10px] hover:text-accent hover:bg-accent-soft"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="w-11 h-11 rounded-xl border border-line bg-surface text-ink cursor-pointer grid place-items-center flex-none hover:border-accent hover:text-accent"
        >
          <Icon name={isDark ? "sun" : "moon"} className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          className="md:hidden w-11 h-11 rounded-xl border border-line bg-surface text-ink cursor-pointer grid place-items-center flex-none hover:border-accent hover:text-accent"
        >
          <Icon name="menu" className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
