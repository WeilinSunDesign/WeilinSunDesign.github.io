import type { CSSProperties, ImgHTMLAttributes } from 'react';
import generatedImages from '../generated/responsive-images';

type ImageAsset = {
  width: number;
  height: number;
  variants: { src: string; width: number }[];
};
const images: Record<string, ImageAsset> = generatedImages;

function assetFor(src?: string) {
  if (!src || /^(?:https?:|data:|blob:|\/\/)/i.test(src)) return;
  try {
    const pathname = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\.\//, '/');
    return images[pathname.startsWith('/') ? pathname : '/' + pathname];
  } catch {
    return;
  }
}

const url = (src: string) => encodeURI(src).replace(/#/g, '%23').replace(/\?/g, '%3F');

// Uses the same image element, classes, alt text and event handlers as before.
export default function ResponsiveImage({
  src, srcSet, sizes, loading = 'lazy', decoding = 'async',
  width, height, style, className, ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const asset = assetFor(src);
  const variants = asset?.variants;
  const fallback = variants?.find(variant => variant.width >= 1920) ?? variants?.at(-1);
  const fixedHeight = height !== undefined || style?.height !== undefined || /(?:^|\s)(?:[\w-]+:)*h-/.test(className ?? '');
  return (
    <img
      {...props}
      className={className}
      src={fallback ? url(fallback.src) : src}
      srcSet={srcSet ?? (variants && variants.length > 1
        ? variants.map(variant => `${url(variant.src)} ${variant.width}w`).join(', ')
        : undefined)}
      sizes={sizes ?? (width ? `${width}px` : '(min-width: 1536px) 1440px, 100vw')}
      width={width ?? asset?.width}
      height={height ?? asset?.height}
      style={asset && !fixedHeight ? { height: 'auto', ...style } : style}
      loading={loading}
      decoding={decoding}
    />
  );
}

// Pair with responsive-background; CSS selects the right file before fetching.
export function responsiveBackground(src: string): CSSProperties {
  const variants = assetFor(src)?.variants;
  const mobile = variants?.find(variant => variant.width >= 1280) ?? variants?.at(-1);
  const desktop = variants?.at(-1);
  return {
    '--background-mobile': `url("${url(mobile?.src ?? src)}")`,
    '--background-desktop': `url("${url(desktop?.src ?? src)}")`,
  } as CSSProperties;
}
