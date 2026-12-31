import Image from "next/image";
import { projects } from "@/lib/data";
import { Icon } from "./icons";
import SectionHead from "./SectionHead";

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

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-h" className="section-pad">
      <div className="wrap">
        <SectionHead kicker="Projects" id="projects-h" title="Selected work from GitHub">
          Three projects that show my current range: BI dashboards, predictive modelling and LLM
          integration. The code for each one is on GitHub.
        </SectionHead>

        {projects.map((project) => (
          <article
            key={project.slug}
            className="bg-surface border border-line rounded-[26px] overflow-hidden shadow-card-sm mb-[30px] grid lg:grid-cols-[0.92fr_1.08fr]"
          >
            <div className="project-visual-panel p-5 md:p-7 flex flex-col justify-center gap-5">
              <span className="self-start font-mono text-xs font-semibold text-[#bcd6ff] border border-white/30 px-3 py-[5px] rounded-full">
                {project.tag}
              </span>
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                className="w-full h-auto rounded-2xl shadow-card"
                sizes="(min-width: 1024px) 520px, 100vw"
              />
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
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-primary btn-sm"
                  >
                    View on GitHub
                    <Icon name="arrowUpRight" className="w-[18px] h-[18px]" />
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-ghost btn-sm"
                  >
                    Live demo
                    <Icon name="arrowUpRight" className="w-[18px] h-[18px]" />
                  </a>
                ) : null}
                {project.demoNote ? (
                  <span className="text-[13.5px] text-muted border border-dashed border-line px-3.5 py-2.5 rounded-xl">
                    {project.demoNote}
                  </span>
                ) : null}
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
                  <Field heading="Key findings">
                    <ul className="grid gap-2">
                      {project.findings.map((finding) => (
                        <li
                          key={finding}
                          className="text-ink-2 text-[15.5px] pl-[22px] relative before:content-[''] before:absolute before:left-0.5 before:top-[11px] before:w-[7px] before:h-[7px] before:rounded-sm before:bg-accent"
                        >
                          {finding}
                        </li>
                      ))}
                    </ul>
                  </Field>
                  <Field heading="Business recommendations">
                    <p className="text-ink-2 text-[15.5px]">{project.recommendations}</p>
                  </Field>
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
