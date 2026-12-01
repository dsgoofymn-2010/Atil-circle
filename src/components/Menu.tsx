import { menuCategories, menuSection } from "../content";
import { ArrowUpRight } from "./Icons";
import { MenuNav } from "./MenuNav";
import { MenuSection } from "./MenuSection";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";
import { SectionLabel } from "./SectionLabel";

const [coffee, specials, smoothies, refreshers, food, desserts] = menuCategories;

export function Menu() {
  return (
    <section id="menu" className="menu" aria-labelledby="menu-title">
      <div className="shell menu__intro">
        <div className="menu__intro-label">
          <Reveal>
            <SectionLabel>{menuSection.label}</SectionLabel>
          </Reveal>
        </div>

        <div className="menu__intro-title">
          <Reveal delay={60}>
            <h2 id="menu-title" className="menu__title">
              {menuSection.headline}
            </h2>
          </Reveal>
        </div>

        <div className="menu__intro-side">
          <Reveal delay={120}>
            <p className="menu__lead">{menuSection.intro}</p>
            <p className="menu__meta">{menuSection.meta}</p>
          </Reveal>
        </div>
      </div>

      <MenuNav />

      <div className="menu__chapters">
        {coffee ? (
          <MenuSection category={coffee} variant="split" mediaSide="right" />
        ) : null}

        {specials ? (
          <MenuSection category={specials} variant="dark" mediaSide="left" />
        ) : null}

        <div className="menu-cold" id="menu-cold">
          <div className="shell">
            <div className="menu-cold__head">
              <Reveal className="menu-cold__label">
                <p>{menuSection.coldLabel}</p>
              </Reveal>
              <Reveal className="menu-cold__title-wrap" delay={60}>
                <h3 className="menu-cold__title">{menuSection.coldTitle}</h3>
              </Reveal>
              <Reveal className="menu-cold__copy-wrap" delay={120}>
                <p className="menu-cold__copy">{menuSection.coldCopy}</p>
              </Reveal>
            </div>

            <div className="menu-cold__grid">
              {smoothies ? (
                <MenuSection category={smoothies} variant="compact" />
              ) : null}
              {refreshers ? (
                <MenuSection category={refreshers} variant="compact" />
              ) : null}
            </div>
          </div>
        </div>

        {food ? <MenuSection category={food} variant="feature" /> : null}
        {desserts ? (
          <MenuSection category={desserts} variant="feature" />
        ) : null}
      </div>

      <div className="menu-poster">
        <div className="shell menu-poster__grid">
          <div className="menu-poster__copy">
            <Reveal>
              <SectionLabel tone="dark">
                {menuSection.posterLabel}
              </SectionLabel>
            </Reveal>
            <Reveal delay={70}>
              <h3 className="menu-poster__title">{menuSection.posterTitle}</h3>
            </Reveal>
            <Reveal delay={130}>
              <p className="menu-poster__text">{menuSection.posterCopy}</p>
            </Reveal>
            <Reveal delay={190}>
              <a
                className="text-link text-link--light menu-poster__open"
                href={menuSection.poster.src}
                target="_blank"
                rel="noreferrer"
              >
                {menuSection.posterLink}
                <ArrowUpRight />
              </a>
            </Reveal>
          </div>

          <Reveal className="menu-poster__figure-wrap" delay={100}>
            <figure className="menu-poster__figure">
              <a
                className="menu-poster__image-link"
                href={menuSection.poster.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`${menuSection.posterLink}. Open the original image file.`}
              >
                <SafeImage
                  src={menuSection.poster.src}
                  width={menuSection.poster.width}
                  height={menuSection.poster.height}
                  alt={menuSection.poster.alt}
                  className="menu-poster__image"
                />
              </a>
              <figcaption className="caption caption--light menu-poster__caption">
                {menuSection.posterCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
