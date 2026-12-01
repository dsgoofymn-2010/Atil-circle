import { useEffect, useRef, useState } from "react";
import { gallerySection, ui } from "../content";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";
import { SectionLabel } from "./SectionLabel";

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (openIndex !== null) {
      wasOpen.current = true;
      return;
    }

    if (!wasOpen.current) return;
    wasOpen.current = false;
    const frame = requestAnimationFrame(() => lastTrigger.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [openIndex]);

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-title">
      <div className="shell">
        <div className="gallery__head">
          <Reveal className="gallery__label">
            <SectionLabel>{gallerySection.label}</SectionLabel>
          </Reveal>
          <Reveal className="gallery__title-wrap" delay={70}>
            <h2 id="gallery-title" className="gallery__title">
              {gallerySection.headline}
            </h2>
          </Reveal>
          <Reveal className="gallery__intro-wrap" delay={140}>
            <p className="gallery__intro">{gallerySection.intro}</p>
          </Reveal>
        </div>

        <div className="gallery__grid">
          {gallerySection.items.map((photo, index) => (
            <button
              type="button"
              className="gallery__item"
              key={photo.filename}
              aria-haspopup="dialog"
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpenIndex(index);
              }}
            >
              <SafeImage
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                className="gallery__image"
              />
              <span className="gallery__meta">
                <span className="gallery__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="gallery__caption">{photo.caption}</span>
                <span className="visually-hidden">
                  {` ${ui.openPhotoPrefix}${photo.alt}`}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        photos={gallerySection.items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </section>
  );
}
