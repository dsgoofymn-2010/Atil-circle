import { story } from "../content";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";
import { SectionLabel } from "./SectionLabel";

export function StorySplit() {
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <div className="shell story__grid">
        <Reveal className="story__media">
          <figure className="story__figure">
            <SafeImage
              src={story.image.src}
              width={story.image.width}
              height={story.image.height}
              alt={story.image.alt}
              className="story__image"
            />
            <figcaption className="caption story__caption">
              {story.image.caption}
            </figcaption>
          </figure>
        </Reveal>

        <div className="story__copy">
          <Reveal>
            <SectionLabel>{story.label}</SectionLabel>
          </Reveal>

          <Reveal delay={70}>
            <h2 id="story-title" className="story__title">
              {story.headline}
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <div className="story__body">
              {story.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? "story__lead" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={210}>
            <blockquote className="story__quote">
              <p>{story.quote}</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
