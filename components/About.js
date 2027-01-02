import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="section-pad">
      <div className="wrap">
        <SectionHead
          kicker="About Me"
          id="about-h"
          title={
            <>
              How Amazon campaigns
              <br />
              led me to data analytics
            </>
          }
        />

        <div className="reveal grid lg:grid-cols-2 gap-x-[56px] gap-y-5 items-start [&>p]:text-ink-2 [&>p]:text-[17px] [&>p:first-child]:text-[19px] [&>p:first-child]:text-ink [&_strong]:text-ink [&_strong]:font-semibold">
          <p>
            Since <strong>2021</strong> I have run Amazon PPC campaigns for UK brands, deciding
            budgets from <strong>ACoS, ROAS, CTR and conversion</strong> every day. The data was
            the part I enjoyed most.
          </p>
          <p>
            Since <strong>2025</strong> I build with <strong>Excel, SQL, Power BI and Python</strong>:
            dashboards, predictions, sentiment tools. Research degree from University of
            Agriculture Faisalabad. Next stop: data engineering and AI-powered data solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
