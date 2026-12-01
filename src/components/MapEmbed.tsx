import { useEffect, useRef, useState } from "react";
import { contact, site, ui } from "../content";
import { ArrowUpRight } from "./Icons";

type MapEmbedProps = {
  directionsUrl: string;
  directionsExternal: string;
};

export function MapEmbed({
  directionsUrl,
  directionsExternal,
}: MapEmbedProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasEmbed = contact.map.embedUrl.trim().length > 0;

  useEffect(() => {
    if (!hasEmbed) return;

    const host = hostRef.current;
    if (!host) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "480px 0px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [hasEmbed]);

  return (
    <div className="map" ref={hostRef}>
      <div className={`map__frame${loaded ? " is-loaded" : ""}`}>
        {hasEmbed && shouldLoad ? (
          <>
            {!loaded ? (
              <p className="map__loading" role="status">
                {ui.mapLoading}
              </p>
            ) : null}
            <iframe
              className="map__iframe"
              src={contact.map.embedUrl}
              title={`${site.name} on Google Maps`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onLoad={() => setLoaded(true)}
            />
          </>
        ) : (
          <div className="map__fallback">
            <span className="map__ring" aria-hidden="true">
              <span className="map__dot" />
            </span>
            <p className="map__wordmark">{site.name}</p>
            <p className="map__fallback-title">{contact.map.fallbackTitle}</p>
            <p className="map__fallback-copy">{contact.map.fallbackCopy}</p>
          </div>
        )}
      </div>

      <div className="map__foot">
        <p className="map__note">{contact.mapLabel}</p>
        <a
          className="text-link map__link"
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
        >
          {contact.map.externalLabel}
          <ArrowUpRight />
          <span className="visually-hidden"> {directionsExternal}</span>
        </a>
      </div>
    </div>
  );
}
