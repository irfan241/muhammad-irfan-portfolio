import { certifications, education } from "@/lib/data";
import { Icon } from "./icons";
import SectionHead from "./SectionHead";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="cert-h" className="section-pad">
      <div className="wrap">
        <SectionHead kicker="Education & Certifications" id="cert-h" title="Credentials" />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-[22px] items-start">
          <article className="reveal bg-navy text-white rounded-[8px] p-8">
            <p className="font-mono text-[12.5px] text-[#9db8d8] uppercase tracking-[0.08em] mb-4">
              Education
            </p>
            <h3 className="text-white text-[23px] mb-2">{education.degree}</h3>
            <p className="text-[#c4d6ee] text-[15.5px]">{education.institution}</p>
            <span className="inline-block mt-[18px] font-mono text-[13px] text-[#bcd6ff]">
              {education.years}
            </span>
            <p className="text-[#c4d6ee] text-[15.5px] mt-5">{education.note}</p>
          </article>

          <div>
            {certifications.map((cert) => (
              <article
                key={cert.title}
                className="reveal flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-1"
              >
                <span className="text-accent mt-0.5 flex-none">
                  <Icon name="award" className="w-[20px] h-[20px]" />
                </span>
                <div className="flex-1">
                  <h3 className="font-sans font-semibold text-[16px] leading-[1.4]">{cert.title}</h3>
                  <p className="text-muted text-sm mt-0.5">{cert.issuer}</p>
                </div>
                <span className="font-mono text-xs text-accent flex-none pt-1">
                  {cert.issued}
                </span>
              </article>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
