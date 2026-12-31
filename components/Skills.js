import { skillCategories } from "@/lib/data";
import { Icon } from "./icons";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h" className="section-pad bg-soft">
      <div className="wrap">
        <SectionHead kicker="Skills" id="skills-h" title="Technical toolkit">
          These are the tools I actually use in my projects and day-to-day analysis. I have
          kept this honest, with no inflated ratings.
        </SectionHead>

        <div className="grid md:grid-cols-2 gap-[22px]">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="bg-surface border border-line rounded-card p-[30px] shadow-card-sm transition duration-200 hover:-translate-y-[3px] hover:border-accent"
            >
              <span className="w-[52px] h-[52px] rounded-[15px] bg-accent-soft text-accent grid place-items-center mb-[18px]">
                <Icon name={category.icon} className="w-[26px] h-[26px]" />
              </span>
              <h3 className="text-[19px] mb-2">{category.title}</h3>
              <p className="text-muted text-[15px] mb-[18px]">{category.description}</p>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-[13.5px] font-semibold bg-soft border border-line text-ink-2 px-[13px] py-1.5 rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
