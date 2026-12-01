import type { MenuCategory } from "../content";
import { menuSection } from "../content";
import { MenuList } from "./MenuList";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";

type MenuSectionProps = {
  category: MenuCategory;
  variant?: "split" | "dark" | "compact" | "feature";
  mediaSide?: "left" | "right";
};

type MenuFigureProps = {
  category: MenuCategory;
  index?: string;
};

function MenuFigure({ category, index }: MenuFigureProps) {
  const image = category.images[0];
  if (!image) return null;

  return (
    <figure className="menu-figure">
      <SafeImage
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        className="menu-figure__image"
      />
      <figcaption className="caption menu-figure__caption">
        {index ? (
          <span className="caption__index" aria-hidden="true">
            {index}
          </span>
        ) : null}
        <span>{image.caption}</span>
      </figcaption>
    </figure>
  );
}

export function MenuSection({
  category,
  variant = "split",
  mediaSide = "right",
}: MenuSectionProps) {
  const titleId = `menu-${category.id}-title`;
  const tone = variant === "dark" ? "dark" : "light";

  if (variant === "compact") {
    return (
      <article
        id={`menu-${category.id}`}
        className={`menu-compact menu-compact--${category.id}`}
        aria-labelledby={titleId}
      >
        <header className="menu-compact__head">
          <p className="menu-compact__index">{category.index}</p>
          <h3 id={titleId} className="menu-compact__title">
            {category.name}
          </h3>
          <p className="menu-compact__kicker">{category.kicker}</p>
        </header>

        <MenuList items={category.items} placeholder={category.placeholder} />
        <p className="menu-compact__note">{category.note}</p>
      </article>
    );
  }

  if (variant === "feature") {
    return (
      <article
        id={`menu-${category.id}`}
        className={`menu-cat menu-cat--feature menu-cat--${category.id}`}
        aria-labelledby={titleId}
      >
        <div className="shell">
          <Reveal>
            <header className="menu-cat__head">
              <p className="menu-cat__index">{category.index}</p>
              <h3 id={titleId} className="menu-cat__title">
                {category.name}
              </h3>
              <p className="menu-cat__kicker">{category.kicker}</p>
            </header>
          </Reveal>

          <Reveal
            className={`menu-feature__media menu-feature__media--${category.id}`}
            delay={70}
          >
            {category.images.map((image, index) => (
              <figure className="menu-feature__figure" key={image.filename}>
                <SafeImage
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  className="menu-feature__image"
                />
                <figcaption className="caption menu-feature__caption">
                  <span className="caption__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{image.caption}</span>
                </figcaption>
              </figure>
            ))}
          </Reveal>

          <Reveal className="menu-feature__foot" delay={110}>
            <p className="menu-cat__note">{category.note}</p>
            <div className="menu-feature__list">
              <p className="menu-feature__label">{menuSection.featureLabel}</p>
              <MenuList
                items={category.items}
                placeholder={category.placeholder}
              />
            </div>
          </Reveal>
        </div>
      </article>
    );
  }

  const articleClass = [
    "menu-cat",
    `menu-cat--${category.id}`,
    `menu-cat--${variant}`,
    `menu-cat--media-${mediaSide}`,
    variant === "dark" ? "menu-cat--dark" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      id={`menu-${category.id}`}
      className={articleClass}
      aria-labelledby={titleId}
    >
      <div className="shell">
        <Reveal>
          <header className="menu-cat__head">
            <p className="menu-cat__index">{category.index}</p>
            <h3 id={titleId} className="menu-cat__title">
              {category.name}
            </h3>
            <p className="menu-cat__kicker">{category.kicker}</p>
          </header>
        </Reveal>

        <div className="menu-cat__body">
          <div className="menu-cat__text">
            <Reveal delay={60}>
              <MenuList
                items={category.items}
                placeholder={category.placeholder}
                tone={tone}
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="menu-cat__note">{category.note}</p>
            </Reveal>
          </div>

          <Reveal className="menu-cat__media" delay={90}>
            <MenuFigure
              category={category}
              index={category.images.length > 0 ? category.index : undefined}
            />
          </Reveal>
        </div>
      </div>
    </article>
  );
}
