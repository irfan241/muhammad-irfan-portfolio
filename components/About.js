import { focusAreas } from "@/lib/data";
import { Icon } from "./icons";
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
              Business experience first,
              <br />
              technical depth growing fast
            </>
          }
        />

        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-11 lg:gap-[52px] items-start">
          <div className="[&>p]:text-ink-2 [&>p]:text-[17px] [&>p]:mb-[18px] [&>p:last-child]:mb-0 [&_strong]:text-ink">
            <p>
              My path into data analytics started inside a business, not a classroom. Since{" "}
              <strong>2021</strong> I have worked in <strong>Amazon e-commerce</strong> —
              optimising PPC campaigns, managing client accounts and reporting on advertising
              performance for UK-based brands, remotely from Lahore.
            </p>
            <p>
              That work meant living in the numbers every day:{" "}
              <strong>ACoS, ROAS, CTR, CPC, conversion rate, impressions, spend and sales</strong>.
              Deciding where budget should go, which campaigns to scale and which to cut taught me
              the most important analytics lesson — a metric only matters if it changes a
              decision.
            </p>
            <p>
              Since <strong>2025</strong> I have been building the technical side deliberately:{" "}
              <strong>Python, SQL, Power BI and advanced Excel</strong>, along with machine
              learning fundamentals and LLM API integration. My projects apply these tools to real
              questions — sales dashboards, price prediction and sentiment analysis.
            </p>
            <p>
              I hold a <strong>Bachelor&apos;s in Agriculture (Plant Breeding &amp; Genetics)</strong>{" "}
              from the University of Agriculture Faisalabad, which gave me a research mindset and
              comfort with experimental data. Longer term, I am moving toward{" "}
              <strong>data engineering and AI-powered data solutions</strong> — but my focus today
              is simple: solving real business problems with clean data and clear communication.
            </p>
          </div>

          <aside
            aria-label="What I focus on"
            className="bg-surface border border-line rounded-card p-7 shadow-card-sm"
          >
            <h3 className="text-lg mb-[18px]">What I bring to a team</h3>
            <ul className="grid gap-4">
              {focusAreas.map((area) => (
                <li key={area.title} className="flex gap-[13px] items-start text-ink-2 text-[15.5px]">
                  <span className="w-[38px] h-[38px] flex-none rounded-[11px] bg-accent-soft text-accent grid place-items-center">
                    <Icon name={area.icon} className="w-[19px] h-[19px]" />
                  </span>
                  <span>
                    <b className="block text-ink text-[15.5px]">{area.title}</b>
                    {area.text}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
