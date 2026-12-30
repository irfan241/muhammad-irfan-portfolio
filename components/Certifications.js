import { certifications, education } from "@/lib/data";
import { Icon } from "./icons";
import SectionHead from "./SectionHead";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-h" className="section-pad">
      <div className="wrap">
        <SectionHead kicker="Education & Certifications" id="cert-h" title="Credentials" />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-[22px] items-start">
          <article className="bg-navy text-white rounded-card p-8 shadow-card">
            <p className="font-mono text-[12.5px] text-[#9db8d8] uppercase tracking-[0.08em] mb-4">
              Education
            </p>
            <h3 className="text-white text-[23px] mb-2">{education.degree}</h3>
            <p className="text-[#c4d6ee] text-[15.5px]">{education.institution}</p>
            <span className="inline-block mt-[18px] font-mono text-[13px] bg-white/10 px-[13px] py-1.5 rounded-full">
              {education.years}
            </span>
            <p className="text-[#c4d6ee] text-[15.5px] mt-5">{education.note}</p>
          </article>

          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <article
                key={cert.title}
                className="bg-surface border border-line rounded-[18px] p-6 shadow-card-sm"
              >
                <span className="w-11 h-11 rounded-[13px] bg-accent-soft text-accent grid place-items-center mb-[15px]">
                  <Icon name="award" className="w-[22px] h-[22px]" />
                </span>
                <h3 className="text-[16.5px] leading-[1.35] mb-[7px]">{cert.title}</h3>
                <p className="text-muted text-sm">{cert.issuer}</p>
                <span className="font-mono text-xs text-accent font-semibold mt-2.5 block">
                  {cert.issued}
                </span>
              </article>
            ))}

            <article className="border border-dashed border-line rounded-[18px] p-6 flex flex-col justify-center">
              <h3 className="text-muted text-[16.5px] leading-[1.35] mb-[7px]">
                + Add next certification
              </h3>
              <p className="text-muted text-sm">
                Space reserved for future credentials — currently continuing to build skills in
                SQL, Power BI and data engineering.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
