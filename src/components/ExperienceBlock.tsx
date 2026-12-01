import type { ExperienceBlockData } from "../content";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";

type ExperienceBlockProps = {
  block: ExperienceBlockData;
};

function BlockCaption({
  block,
  caption,
}: {
  block: ExperienceBlockData;
  caption: string;
}) {
  return (
    <figcaption className="caption experience-block__caption">
      <span className="caption__index" aria-hidden="true">
        {block.index}
      </span>
      <span>{caption}</span>
    </figcaption>
  );
}

export function ExperienceBlock({ block }: ExperienceBlockProps) {
  if (block.variant === "full") {
    return (
      <article className="experience-block experience-block--full">
        <Reveal className="experience-block__bleed">
          <figure className="experience-block__figure">
            <SafeImage
              src={block.image.src}
              width={block.image.width}
              height={block.image.height}
              alt={block.image.alt}
              className="experience-block__image"
            />
            <BlockCaption block={block} caption={block.image.caption} />
          </figure>
        </Reveal>

        <div className="shell experience-block__full-foot">
          <p className="experience-block__label">
            <span aria-hidden="true">{block.index}</span>
            {block.label}
          </p>
          <div className="experience-block__full-copy">
            <h3 className="experience-block__title">{block.title}</h3>
            <p className="experience-block__copy">{block.copy}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`experience-block experience-block--${block.variant}`}
    >
      <div className="shell experience-block__grid">
        <Reveal className="experience-block__media">
          <figure className="experience-block__figure">
            <SafeImage
              src={block.image.src}
              width={block.image.width}
              height={block.image.height}
              alt={block.image.alt}
              className="experience-block__image"
            />
            <BlockCaption block={block} caption={block.image.caption} />
          </figure>
        </Reveal>

        <div className="experience-block__text">
          <Reveal>
            <p className="experience-block__label">
              <span aria-hidden="true">{block.index}</span>
              {block.label}
            </p>
          </Reveal>
          <Reveal delay={70}>
            <h3 className="experience-block__title">{block.title}</h3>
          </Reveal>
          <Reveal delay={140}>
            <p className="experience-block__copy">{block.copy}</p>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
