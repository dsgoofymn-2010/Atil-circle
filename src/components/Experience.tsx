import { experience } from "../content";
import { ExperienceBlock } from "./ExperienceBlock";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  return (
    <section
      id="experience"
      className="experience"
      aria-labelledby="experience-title"
    >
      <div className="shell experience__head">
        <div className="experience__head-label">
          <Reveal>
            <SectionLabel>{experience.label}</SectionLabel>
          </Reveal>
        </div>
        <div className="experience__head-title">
          <Reveal delay={60}>
            <h2 id="experience-title" className="experience__title">
              {experience.headline}
            </h2>
          </Reveal>
        </div>
        <div className="experience__head-side">
          <Reveal delay={120}>
            <p className="experience__intro">{experience.intro}</p>
            <p className="experience__meta" aria-hidden="true">
              i — iii
            </p>
          </Reveal>
        </div>
      </div>

      <div className="experience__blocks">
        {experience.blocks.map((block) => (
          <ExperienceBlock key={block.index} block={block} />
        ))}
      </div>
    </section>
  );
}
