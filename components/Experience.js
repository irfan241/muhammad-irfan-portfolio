import { experience } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-h" className="section-pad bg-soft">
      <div className="wrap">
        <SectionHead
          kicker="Professional Experience"
          id="exp-h"
          title={
            <>
              E-commerce analytics,
              <br />
              learned on live budgets
            </>
          }
        >
          Presented honestly: this is advertising and business analytics experience — the
          foundation my data analysis work builds on.
        </SectionHead>

        <div className="relative ml-1 md:ml-2.5 pl-[30px] md:pl-[38px] before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-0.5 before:bg-line">
          {experience.map((job) => (
            <article key={job.title} className="relative pb-[42px] last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[30px] md:-left-[38px] top-1.5 w-4 h-4 rounded-full bg-bg border-[3.5px] border-accent"
              />
              <p className="font-mono text-[13px] font-semibold text-accent">{job.period}</p>
              <h3 className="text-[22px] mt-1.5 mb-0.5">{job.title}</h3>
              <p className="text-muted font-semibold text-[15.5px] mb-3.5">{job.organisation}</p>
              <ul className="grid md:grid-cols-2 gap-x-[30px] gap-y-[9px]">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="text-ink-2 text-[15.5px] pl-[22px] relative before:content-[''] before:absolute before:left-0.5 before:top-[11px] before:w-[7px] before:h-[7px] before:rounded-sm before:bg-accent"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 bg-accent-soft rounded-2xl px-6 py-5 text-ink-2 text-[15.5px]">
          <strong className="text-ink">Why this matters for data roles:</strong> I have spent
          years being accountable for numbers that affect real revenue. That commercial judgement —
          knowing which metric to watch, when a change is noise, and how to explain it to a
          decision-maker — is what I now pair with Python, SQL and BI tools.
        </p>
      </div>
    </section>
  );
}
