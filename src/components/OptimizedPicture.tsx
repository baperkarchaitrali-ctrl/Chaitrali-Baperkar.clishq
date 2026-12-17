import React from 'react';
import { IMAGE_MANIFEST } from '../data/imageManifest';

interface OptimizedPictureProps {
  src: string;
  manifestKey?: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  ariaHidden?: boolean;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

/**
 * Renders an AVIF/WebP <picture> with original JPEG fallback, explicit intrinsic
 * width/height to minimize CLS, eager+high priority for above-the-fold hero images,
 * and lazy async decoding for below-the-fold imagery.
 */
export const OptimizedPicture: React.FC<OptimizedPictureProps> = ({
  src,
  manifestKey,
  alt,
  width,
  height,
  priority = false,
  sizes,
  className,
  imgClassName,
  ariaHidden,
  referrerPolicy = 'no-referrer',
}) => {
  const entry = IMAGE_MANIFEST[manifestKey || src];
  const resolvedWidth = width ?? entry?.width;
  const resolvedHeight = height ?? entry?.height;

  const imgProps: React.ImgHTMLAttributes<HTMLImageElement> = {
    src,
    alt,
    width: resolvedWidth,
    height: resolvedHeight,
    loading: priority ? 'eager' : 'lazy',
    decoding: priority ? 'sync' : 'async',
    fetchPriority: priority ? 'high' : undefined,
    referrerPolicy,
    'aria-hidden': ariaHidden,
    className: imgClassName,
  };

  if (!entry) {
    return <img {...imgProps} />;
  }

  return (
    <picture className={className}>
      <source
        type="image/avif"
        srcSet={entry.avifSrcSet || entry.avif}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={entry.webpSrcSet || entry.webp}
        sizes={sizes}
      />
      <img {...imgProps} />
    </picture>
  );
};
