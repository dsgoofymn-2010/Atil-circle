import type { CSSProperties } from "react";
import { useState } from "react";

type SafeImageProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
};

export function SafeImage({
  src,
  width,
  height,
  alt,
  className,
  priority = false,
  style,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`safe-image-fallback${className ? ` ${className}` : ""}`}
        style={{
          aspectRatio: `${width} / ${height}`,
          ...style,
        }}
        role="img"
        aria-label={alt}
      >
        <span className="safe-image-fallback__tag">Image unavailable</span>
        <span className="safe-image-fallback__alt">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      draggable={false}
      onError={() => setFailed(true)}
      style={{ maxWidth: `${width}px`, ...style }}
    />
  );
}
