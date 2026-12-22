"use client";

import { useEffect, useRef, useState } from "react";

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: "eager" | "lazy";
}

export default function SkeletonImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  loading = "lazy",
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-surface-container ${wrapperClassName}`}>
      {/* Skeleton layer fades out smoothly once image finishes loading */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 skeleton-shimmer transition-opacity duration-500 pointer-events-none ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`transition-opacity duration-500 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </div>
  );
}
