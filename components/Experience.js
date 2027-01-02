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
            <article key={job.title} className="reveal grid md:grid-cols-[190px_1fr] gap-x-10 gap-y-2 border-t border-line py-8 first:border-t-0 first:pt-0">
              <p className="font-mono text-[13px] text-accent pt-1.5">{job.period}</p>
              <div>
              <h3 className="text-[23px] mb-0.5">{job.title}</h3>
              <p className="text-muted font-medium text-[15.5px] mb-4">{job.organisation}</p>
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
              </div>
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
