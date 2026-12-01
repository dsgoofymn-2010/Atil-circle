import { hero } from "../content";
import { SafeImage } from "./SafeImage";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="hero__wordmark">{hero.wordmark}</p>

          <h1 id="hero-title" className="hero__title">
            A Little Moment.
            <br />
            A Lasting Experience.
          </h1>

          <p className="hero__support">{hero.support}</p>

          <div className="hero__actions">
            <a className="button" href={hero.primary.href}>
              {hero.primary.label}
            </a>
            <a className="text-link" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>

          <p className="hero__detail">{hero.detailLine}</p>
        </div>

        <div className="hero__media">
          <figure className="hero__figure">
            <SafeImage
              src={hero.image.src}
              width={hero.image.width}
              height={hero.image.height}
              alt={hero.image.alt}
              className="hero__image"
              priority
            />
            <figcaption className="caption hero__caption">
              {hero.image.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
