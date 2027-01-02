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
          To be clear, this is advertising and business analytics experience. It is the
          foundation that my data analysis work builds on.
        </SectionHead>

        <div>
          {experience.map((job) => (
            <article key={job.title} className="reveal border-t border-line py-6 first:border-t-0 first:pt-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                <h3 className="text-[24px]">{job.title}</h3>
                <p className="font-mono text-[13px] text-accent">{job.period}</p>
              </div>
              <p className="text-muted font-medium text-[15.5px] mt-1 mb-5">{job.organisation}</p>
              <ul className="grid md:grid-cols-2 gap-x-12 gap-y-2.5">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="text-ink-2 text-[15.5px] pl-[20px] relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-[6px] before:h-[6px] before:rounded-sm before:bg-accent"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="reveal mt-4 border-l-2 border-accent pl-5 py-1 text-ink-2 text-[16px] max-w-[75ch]">
          <strong className="text-ink">Why this matters for data roles:</strong> I have spent
          years being accountable for numbers that affect real revenue. I learned which metric
          to watch, when a change is just noise, and how to explain it to a decision maker. I
          now pair that commercial judgement with MS Excel, SQL, Power BI and Python.
        </p>
      </div>
    </section>
  );
}
