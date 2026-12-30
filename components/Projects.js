import { projects } from "@/lib/data";
import { Icon } from "./icons";
import SectionHead from "./SectionHead";

// Decorative illustrations for each project card (ported from the HTML version).
function ProjectVisual({ kind, label }) {
  if (kind === "dashboard") {
    return (
      <svg viewBox="0 0 420 240" role="img" aria-label={label} className="w-full h-auto">
        <rect x="8" y="8" width="404" height="224" rx="16" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" />
        <rect x="28" y="28" width="110" height="14" rx="7" fill="rgba(255,255,255,.35)" />
        <rect x="28" y="54" width="70" height="10" rx="5" fill="rgba(255,255,255,.18)" />
        <rect x="300" y="26" width="92" height="26" rx="13" fill="none" stroke="#5b9bff" strokeWidth="2" />
        <circle cx="318" cy="39" r="5" fill="#5b9bff" />
        <rect x="330" y="34" width="48" height="10" rx="5" fill="rgba(255,255,255,.3)" />
        <g fill="#5b9bff">
          <rect x="40" y="150" width="30" height="58" rx="5" />
          <rect x="86" y="122" width="30" height="86" rx="5" opacity=".75" />
          <rect x="132" y="138" width="30" height="70" rx="5" opacity=".55" />
          <rect x="178" y="100" width="30" height="108" rx="5" />
        </g>
        <polyline
          points="250,180 290,148 322,160 362,108 394,84"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill="#fff">
          <circle cx="250" cy="180" r="5" />
          <circle cx="322" cy="160" r="5" />
          <circle cx="394" cy="84" r="5" />
        </g>
        <line x1="28" y1="208" x2="392" y2="208" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === "regression") {
    return (
      <svg viewBox="0 0 420 240" role="img" aria-label={label} className="w-full h-auto">
        <rect x="8" y="8" width="404" height="224" rx="16" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)" />
        <line x1="52" y1="30" x2="52" y2="202" stroke="rgba(255,255,255,.3)" strokeWidth="2" />
        <line x1="52" y1="202" x2="392" y2="202" stroke="rgba(255,255,255,.3)" strokeWidth="2" />
        <g fill="#93c5fd">
          <circle cx="90" cy="176" r="6" />
          <circle cx="128" cy="158" r="6" />
          <circle cx="160" cy="166" r="6" />
          <circle cx="196" cy="128" r="6" />
          <circle cx="228" cy="138" r="6" />
          <circle cx="262" cy="104" r="6" />
          <circle cx="296" cy="112" r="6" />
          <circle cx="330" cy="76" r="6" />
          <circle cx="362" cy="62" r="6" />
        </g>
        <line x1="70" y1="192" x2="384" y2="48" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <g stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="4 5">
          <line x1="196" y1="128" x2="196" y2="142" />
          <line x1="330" y1="76" x2="330" y2="88" />
        </g>
        <path d="M322 196v-26l22-18 22 18v26" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        <rect x="338" y="178" width="12" height="18" fill="#5b9bff" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 240" role="img" aria-label={label} className="w-full h-auto">
      <rect x="36" y="30" width="230" height="52" rx="16" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.2)" />
      <rect x="56" y="48" width="150" height="10" rx="5" fill="rgba(255,255,255,.4)" />
      <rect x="56" y="64" width="96" height="10" rx="5" fill="rgba(255,255,255,.22)" />
      <rect x="286" y="42" width="98" height="30" rx="15" fill="#14532d" />
      <circle cx="306" cy="57" r="6" fill="#4ade80" />
      <rect x="320" y="52" width="48" height="10" rx="5" fill="#bbf7d0" />
      <rect x="154" y="104" width="230" height="52" rx="16" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.2)" />
      <rect x="174" y="122" width="140" height="10" rx="5" fill="rgba(255,255,255,.4)" />
      <rect x="174" y="138" width="88" height="10" rx="5" fill="rgba(255,255,255,.22)" />
      <rect x="36" y="116" width="98" height="30" rx="15" fill="#7f1d1d" />
      <circle cx="56" cy="131" r="6" fill="#f87171" />
      <rect x="70" y="126" width="48" height="10" rx="5" fill="#fecaca" />
      <rect x="36" y="178" width="230" height="40" rx="16" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.2)" />
      <rect x="56" y="193" width="120" height="10" rx="5" fill="rgba(255,255,255,.4)" />
      <rect x="286" y="183" width="98" height="30" rx="15" fill="#1e3a5f" />
      <circle cx="306" cy="198" r="6" fill="#5b9bff" />
      <rect x="320" y="193" width="48" height="10" rx="5" fill="#bfdbfe" />
    </svg>
  );
}

function Field({ heading, children }) {
  return (
    <div className="mb-4">
      <h4 className="text-[12.5px] uppercase tracking-[0.08em] text-muted font-sans font-bold mb-[5px]">
        {heading}
      </h4>
      {children}
    </div>
  );
}

// Findings / recommendations are placeholders in lib/data.js until real
// results are added — render them in the dashed placeholder style.
function PlaceholderField({ heading, text }) {
  const [boldPart, ...rest] = text.split(" — ");
  return (
    <Field heading={heading}>
      <p className="placeholder">
        <b>{boldPart}</b>
        {rest.length > 0 ? ` — ${rest.join(" — ")}` : ""}
      </p>
    </Field>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-h" className="section-pad">
      <div className="wrap">
        <SectionHead kicker="Projects" id="projects-h" title="Selected work from GitHub">
          Three projects that best represent my current range — BI dashboards, predictive
          modelling and LLM integration. Full code is on GitHub.
        </SectionHead>

        {projects.map((project) => (
          <article
            key={project.slug}
            className="bg-surface border border-line rounded-[26px] overflow-hidden shadow-card-sm mb-[30px] grid lg:grid-cols-[0.92fr_1.08fr]"
          >
            <div className="project-visual-panel p-[34px] flex flex-col justify-between gap-[26px] lg:min-h-[340px]">
              <span className="self-start font-mono text-xs font-semibold text-[#bcd6ff] border border-white/30 px-3 py-[5px] rounded-full">
                {project.tag}
              </span>
              <ProjectVisual kind={project.visual} label={project.visualLabel} />
            </div>

            <div className="px-6 py-7 md:px-9 md:py-[34px]">
              <h3 className="text-[25px] mb-1.5">{project.title}</h3>
              <p className="text-accent font-bold text-[14.5px] mb-5">{project.subtitle}</p>

              <Field heading="Problem statement">
                <p className="text-ink-2 text-[15.5px]">{project.problem}</p>
              </Field>
              <Field heading="Business objective">
                <p className="text-ink-2 text-[15.5px]">{project.objective}</p>
              </Field>

              <div className="flex flex-wrap gap-2 mt-5 mb-6" aria-label="Tools used">
                {project.tools.map((tool) => (
                  <span key={tool} className="tool-chip">
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 items-center">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-primary btn-sm"
                >
                  View on GitHub
                  <Icon name="arrowUpRight" className="w-[18px] h-[18px]" />
                </a>
                <span className="text-[13.5px] text-muted border border-dashed border-line px-3.5 py-2.5 rounded-xl">
                  {project.demoNote}
                </span>
              </div>

              <details className="case mt-[22px] border-t border-line pt-1.5">
                <summary className="cursor-pointer font-bold text-accent text-[15px] py-2.5 flex items-center gap-2 min-h-[40px]">
                  Case study details
                  <Icon name="chevronDown" className="chev w-[17px] h-[17px]" />
                </summary>
                <div className="pt-1.5 pb-1">
                  <Field heading="Approach & methodology">
                    <p className="text-ink-2 text-[15.5px]">{project.approach}</p>
                  </Field>
                  <PlaceholderField heading="Key findings" text={project.findings} />
                  <PlaceholderField
                    heading="Business recommendations"
                    text={project.recommendations}
                  />
                </div>
              </details>
            </div>
          </article>
        ))}

        <p className="text-center text-muted">
          More experiments and practice projects live on my{" "}
          <a
            href="https://github.com/irfan241?tab=repositories"
            target="_blank"
            rel="noopener"
            className="font-bold px-1 py-2 inline-block"
          >
            GitHub profile →
          </a>
        </p>
      </div>
    </section>
  );
}
