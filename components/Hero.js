import { facts, metrics } from "@/lib/data";
import { person } from "@/lib/site";
import { GitHubIcon, Icon, LinkedInIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative pt-12 pb-[64px] md:pt-[72px] md:pb-[80px]"
    >
      <div className="wrap relative">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-11 lg:gap-16 items-start">
          <div>
            <p className="hero-anim flex items-start gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.1em] text-muted mb-6">
              <i aria-hidden="true" className="w-2 h-2 mt-[5px] rounded-full bg-green-600 flex-none" />
              Open to Data Analyst opportunities · Lahore &amp; remote
            </p>

            <h1 className="hero-anim text-[clamp(46px,6.5vw,76px)] tracking-[-0.015em]" style={{ "--hero-delay": "0.08s" }}>
              Muhammad Irfan
              <span className="block text-accent text-[clamp(28px,3.8vw,42px)] mt-2 tracking-[-0.01em]">
                Data Analyst
              </span>
            </h1>

            <p className="hero-anim font-mono text-[13.5px] text-muted mt-7 border-y border-line py-3.5 leading-[1.9]" style={{ "--hero-delay": "0.16s" }}>
              <b className="text-ink-2 font-semibold">MS Excel</b> ·{" "}
              <b className="text-ink-2 font-semibold">SQL</b> ·{" "}
              <b className="text-ink-2 font-semibold">Power BI</b> ·{" "}
              <b className="text-ink-2 font-semibold">Python</b> · Business Intelligence ·
              Predictive Analytics
            </p>

            <p className="hero-anim text-[18.5px] text-muted mt-6 max-w-[36em]" style={{ "--hero-delay": "0.24s" }}>
              I turn raw business data into clear insights that help people decide what to do
              next. Since 2021 I have worked with{" "}
              <strong className="text-ink-2">Amazon e-commerce and advertising data</strong>,
              tracking spend, sales and conversion every day. I now bring that same commercial
              understanding to data analysis with MS Excel, SQL, Power BI and Python.
            </p>

            <div className="hero-anim flex flex-wrap gap-3.5 mt-8" style={{ "--hero-delay": "0.32s" }}>
              <a href="#projects" className="btn btn-primary">
                Explore My Projects
                <Icon name="arrowRight" className="w-[18px] h-[18px]" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Contact Me
              </a>
            </div>

            <div className="hero-anim flex gap-x-6 gap-y-2 mt-7 flex-wrap" style={{ "--hero-delay": "0.4s" }}>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-ink-2 no-underline font-medium text-[14.5px] py-1.5 border-b border-line hover:text-accent hover:border-accent"
              >
                <LinkedInIcon className="w-[17px] h-[17px]" /> LinkedIn
              </a>
              <a
                href={person.github}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 text-ink-2 no-underline font-medium text-[14.5px] py-1.5 border-b border-line hover:text-accent hover:border-accent"
              >
                <GitHubIcon className="w-[17px] h-[17px]" /> GitHub
              </a>
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-2 text-ink-2 no-underline font-medium text-[14.5px] py-1.5 border-b border-line hover:text-accent hover:border-accent"
              >
                <Icon name="mail" className="w-[17px] h-[17px]" /> {person.email}
              </a>
            </div>
          </div>

          <div className="hero-anim relative max-w-[420px] w-full lg:justify-self-end" style={{ "--hero-delay": "0.2s" }}>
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
              className="portrait-panel relative aspect-[4/4.4] rounded-[8px] flex flex-col items-center justify-center gap-2 text-white overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="relative w-28 h-28 rounded-[8px] border border-white/40 grid place-items-center font-display text-[42px]"
              >
                MI
              </div>
              <p className="relative font-display text-[22px] mt-3">Muhammad Irfan</p>
              <p className="relative text-[#bcd6ff] text-[14.5px]">
                Data Analyst · Lahore, Pakistan
              </p>
              <p className="relative mt-[18px] font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#9db8d8]">
                Professional photo placeholder
              </p>
            </div>

            <div className="mt-4 border border-line rounded-[8px] px-5 py-4 bg-surface">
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
          className="reveal mt-[64px] border-t-2 border-ink grid grid-cols-2 lg:grid-cols-4"
          aria-label="Profile summary"
        >
          {facts.map((fact, index) => (
            <div
              key={fact.title}
              className={`py-[18px] pr-[18px] lg:py-[22px] lg:px-6 ${
                index === 0 ? "lg:pl-0" : "lg:border-l lg:border-line"
              }`}
            >
              <b className="font-display text-[18px] block">{fact.title}</b>
              <span className="text-muted text-sm">{fact.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
