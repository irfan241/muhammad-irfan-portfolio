import { skillCategories } from "@/lib/data";
import { Icon } from "./icons";
import SectionHead from "./SectionHead";

// Original technology logos (public/icons), shown beside the skill name.
const skillIcons = {
  Python: "/icons/python.svg",
  NumPy: "/icons/numpy.svg",
  Pandas: "/icons/pandas.svg",
  MySQL: "/icons/mysql.svg",
  "MS SQL Server": "/icons/microsoftsqlserver.svg",
  "Microsoft Excel": "/icons/excel.svg",
  "Power BI": "/icons/powerbi.svg",
  Matplotlib: "/icons/matplotlib.svg",
  Streamlit: "/icons/streamlit.svg",
  "Scikit-learn": "/icons/scikitlearn.svg",
};

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h" className="section-pad bg-soft">
      <div className="wrap">
        <SectionHead kicker="Skills" id="skills-h" title="Technical toolkit">
          Tools I actually use. No inflated ratings.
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
                    className="flex items-center gap-2 text-[13.5px] font-medium border border-line bg-surface text-ink-2 px-3 py-1.5 rounded-[4px] transition-transform duration-200 hover:scale-[1.04]"
                  >
                    {skillIcons[skill] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={skillIcons[skill]} alt="" width={18} height={18} className="w-[18px] h-[18px] object-contain flex-none" />
                    ) : skill === "SQL" ? (
                      <Icon name="database" className="w-[16px] h-[16px] text-accent flex-none" />
                    ) : skill === "Seaborn" ? (
                      <Icon name="bars" className="w-[16px] h-[16px] text-accent flex-none" />
                    ) : null}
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
