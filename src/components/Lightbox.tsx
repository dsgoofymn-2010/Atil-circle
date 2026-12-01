import { useEffect, useRef } from "react";
import type { ImageAsset } from "../content";
import { site, ui } from "../content";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { trapTabKey } from "../utils/trapTabKey";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from "./Icons";
import { SafeImage } from "./SafeImage";

type LightboxProps = {
  photos: readonly ImageAsset[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const open = index !== null;
  const photo = index === null ? null : photos[index];

  useBodyScrollLock(open);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => closeRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const go = (direction: number) => {
    if (index === null) return;
    const next = (index + direction + photos.length) % photos.length;
    onNavigate(next);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={ui.lightboxLabel}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        trapTabKey(event.currentTarget, event);
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
      }}
    >
      <div className="lightbox__bar">
        <p className="lightbox__brand">{site.name}</p>

        <p className="lightbox__counter" aria-live="polite">
          {index === null ? "" : `${String(index + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`}
        </p>

        <button
          ref={closeRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label={ui.closeLightbox}
        >
          <Close />
        </button>
      </div>

      <p className="visually-hidden">{ui.lightboxHelp}</p>

      <div
        className="lightbox__stage"
        onPointerDown={(event) => {
          pointerStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          const start = pointerStart.current;
          pointerStart.current = null;
          if (!start) return;

          const dx = event.clientX - start.x;
          const dy = event.clientY - start.y;

          if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            go(dx > 0 ? -1 : 1);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => go(-1)}
          aria-label={ui.previousPhoto}
        >
          <ArrowLeft />
        </button>

        <figure className="lightbox__figure">
          {photo ? (
            <SafeImage
              key={photo.filename}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              className="lightbox__image"
              priority
              style={{
                maxWidth: "min(92vw, 1400px)",
                maxHeight: "calc(100dvh - 220px)",
                width: "auto",
                height: "auto",
              }}
            />
          ) : null}
        </figure>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => go(1)}
          aria-label={ui.nextPhoto}
        >
          <ArrowRight />
        </button>
      </div>

      <div className="lightbox__foot">
        <p className="lightbox__caption">{photo?.caption ?? ""}</p>
        {photo ? (
          <a
            className="lightbox__original"
            href={photo.src}
            target="_blank"
            rel="noreferrer"
          >
            {ui.openOriginal}
            <ArrowUpRight />
          </a>
        ) : (
          <span />
        )}
      </div>
    </dialog>
  );
}
