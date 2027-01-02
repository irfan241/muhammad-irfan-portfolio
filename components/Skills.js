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

        <div>
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="reveal grid md:grid-cols-[0.9fr_1.1fr] gap-x-12 gap-y-3 border-t border-line py-6 first:border-t-0 first:pt-0"
            >
              <div className="flex items-start gap-3.5">
                <span className="text-accent mt-1">
                  <Icon name={category.icon} className="w-[22px] h-[22px]" />
                </span>
                <h3 className="text-[21px]">{category.title}</h3>
              </div>
              <div>
              <p className="text-muted text-[15.5px] mb-4">{category.description}</p>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-[13.5px] font-medium border border-line text-ink-2 px-3 py-1 rounded-[4px]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
