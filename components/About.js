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

        <div className="reveal grid lg:grid-cols-2 gap-x-[56px] items-start [&>p]:text-ink-2 [&>p]:text-[17px] [&>p]:mb-[20px] [&>p:first-child]:text-[19px] [&>p:first-child]:text-ink [&_strong]:text-ink [&_strong]:font-semibold">
          <p>
            My interest in data did not start in a classroom. It started at work. Since{" "}
            <strong>2021</strong> I have worked in <strong>Amazon e-commerce</strong>, running PPC
            campaigns, managing client accounts and reporting on advertising performance for
            UK-based brands, remotely from Lahore.
          </p>
          <p>
            That job meant looking at numbers every single day:{" "}
            <strong>ACoS, ROAS, CTR, CPC, conversion rate, impressions, spend and sales</strong>.
            I had to decide where the budget should go, which campaigns to scale and which ones
            to stop. Working with these KPIs slowly built my analytical thinking, and I realised
            the part of the job I enjoyed most was the data itself. That is why I chose the Data
            Analyst path.
          </p>
          <p>
            Since <strong>2025</strong> I have been building the technical side properly:{" "}
            <strong>MS Excel, SQL, Power BI and Python</strong>, along with machine learning
            fundamentals and LLM API integration. My projects use these tools on real questions,
            like sales dashboards, salary prediction and sentiment analysis.
          </p>
          <p>
            I hold a <strong>Bachelor&apos;s in Agriculture (Plant Breeding &amp; Genetics)</strong>{" "}
            from the University of Agriculture Faisalabad, which gave me a research mindset and
            comfort with experimental data. This move into analytics is a natural next step from
            my campaign management work, because both are about reading numbers honestly and
            acting on them. Longer term I want to grow toward{" "}
            <strong>data engineering and AI-powered data solutions</strong>, but my focus today is
            simple: solving real business problems with clean data and clear communication.
          </p>
        </div>
      </div>
    </section>
  );
}
