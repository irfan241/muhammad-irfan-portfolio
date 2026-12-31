import { facts, metrics } from "@/lib/data";
import { person } from "@/lib/site";
import { GitHubIcon, Icon, LinkedInIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pt-12 pb-[70px] md:pt-[76px] md:pb-[84px]"
    >
      <div aria-hidden="true" className="hero-grid-bg absolute inset-0 pointer-events-none" />
      <div className="wrap relative">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-11 lg:gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-[9px] bg-accent-soft text-accent-dark dark:text-[#bcd6ff] font-bold text-[13.5px] px-3.5 py-[7px] rounded-full mb-[22px]">
              <i aria-hidden="true" className="w-2 h-2 rounded-full bg-green-600 flex-none" />
              Open to Data Analyst opportunities · Lahore &amp; remote
            </span>

            <h1 className="text-[clamp(42px,6vw,68px)] font-extrabold tracking-[-0.02em]">
              Muhammad Irfan
              <span className="block text-accent text-[clamp(26px,3.6vw,40px)] font-bold mt-2.5 tracking-[-0.01em]">
                Data Analyst
              </span>
            </h1>

            <p className="font-mono text-[13.5px] text-muted mt-[22px] leading-[1.9]">
              <b className="text-ink-2 font-semibold">MS Excel</b> ·{" "}
              <b className="text-ink-2 font-semibold">SQL</b> ·{" "}
              <b className="text-ink-2 font-semibold">Power BI</b> ·{" "}
              <b className="text-ink-2 font-semibold">Python</b> · Business Intelligence ·
              Predictive Analytics
            </p>

            <p className="text-[18.5px] text-muted mt-4 max-w-[36em]">
              I turn raw business data into clear insights that help people decide what to do
              next. Since 2021 I have worked with{" "}
              <strong className="text-ink-2">Amazon e-commerce and advertising data</strong>,
              tracking spend, sales and conversion every day. I now bring that same commercial
              understanding to data analysis with MS Excel, SQL, Power BI and Python.
            </p>

            <div className="flex flex-wrap gap-3.5 mt-8">
              <a href="#projects" className="btn btn-primary">
                Explore My Projects
                <Icon name="arrowRight" className="w-[18px] h-[18px]" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Contact Me
              </a>
            </div>

            <div className="flex gap-2.5 mt-[26px] flex-wrap">
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-muted no-underline font-semibold text-[14.5px] px-3.5 py-[9px] border border-line rounded-full bg-surface hover:text-accent hover:border-accent"
              >
                <LinkedInIcon className="w-[17px] h-[17px]" /> LinkedIn
              </a>
              <a
                href={person.github}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-muted no-underline font-semibold text-[14.5px] px-3.5 py-[9px] border border-line rounded-full bg-surface hover:text-accent hover:border-accent"
              >
                <GitHubIcon className="w-[17px] h-[17px]" /> GitHub
              </a>
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-2 text-muted no-underline font-semibold text-[14.5px] px-3.5 py-[9px] border border-line rounded-full bg-surface hover:text-accent hover:border-accent"
              >
                <Icon name="mail" className="w-[17px] h-[17px]" /> {person.email}
              </a>
            </div>
          </div>

          <div className="relative max-w-[440px] w-full">
            {/*
              TODO: replace this placeholder with your professional photo.
              1. Put your photo in the /public folder, e.g. public/profile.jpg
              2. Replace the <div className="portrait-panel ..."> block below with:
                 <Image src="/profile.jpg" alt="Muhammad Irfan, Data Analyst"
                        width={880} height={1012}
                        className="rounded-[28px] shadow-card object-cover aspect-[4/4.6] w-full" />
              3. Add: import Image from "next/image"; at the top of this file.
            */}
            <div
              role="img"
              aria-label="Profile photo placeholder for Muhammad Irfan"
              className="portrait-panel relative aspect-[4/4.6] rounded-[28px] flex flex-col items-center justify-center gap-2 text-white shadow-card overflow-hidden border border-dashed border-white/35"
            >
              <div
                aria-hidden="true"
                className="relative w-32 h-32 rounded-full bg-white/10 border-2 border-white/35 grid place-items-center font-display text-[44px] font-extrabold"
              >
                MI
              </div>
              <p className="relative font-display font-bold text-[21px] mt-2.5">Muhammad Irfan</p>
              <p className="relative text-[#bcd6ff] text-[14.5px]">
                Data Analyst · Lahore, Pakistan
              </p>
              <p className="relative mt-[18px] text-[12.5px] text-[#9db8d8] border border-dashed border-white/40 px-3.5 py-1.5 rounded-full">
                Professional photo placeholder
              </p>
            </div>

            <div className="absolute left-0 right-0 md:-left-[18px] md:-right-[18px] -bottom-[26px] bg-surface border border-line rounded-[18px] shadow-card px-5 py-4">
              <p className="text-[11.5px] font-bold tracking-[0.09em] uppercase text-muted mb-2">
                Business metrics I work with
              </p>
              <div
                className="flex flex-wrap gap-[7px]"
                aria-label="ACoS, ROAS, CTR, CPC, conversion rate, impressions, ad spend and sales"
              >
                {metrics.map((metric) => (
                  <span key={metric} className="tool-chip px-2.5 py-1">
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-[74px] border-t border-b border-line grid grid-cols-2 lg:grid-cols-4"
          aria-label="Profile summary"
        >
          {facts.map((fact, index) => (
            <div
              key={fact.title}
              className={`py-[18px] pr-[18px] lg:py-[22px] lg:px-6 ${
                index === 0 ? "lg:pl-0" : "lg:border-l lg:border-line"
              }`}
            >
              <b className="font-display text-[17px] block">{fact.title}</b>
              <span className="text-muted text-sm">{fact.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
