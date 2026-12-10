/* eslint-disable @next/next/no-img-element -- images are pre-optimised WebP with a hand-built srcset (images.unoptimized) */
import manifest from "@/lib/images.json";

type Entry = { widths: number[]; w: number; h: number };
const IMAGES = manifest as Record<string, Entry>;

type Props = {
  name: string;
  alt: string;
  sizes: string;
  /** Optional portrait crop served to phones (art direction). */
  mobile?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

const entry = (name: string) => {
  const e = IMAGES[name];
  if (!e) throw new Error(`Unknown image: ${name}`);
  return e;
};
const srcSetOf = (name: string) =>
  [...entry(name).widths].sort((a, b) => a - b).map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");

/** Responsive image served straight from /public/img (no Vercel image optimisation). */
export default function Pic({ name, alt, sizes, mobile, priority = false, className = "cover", style }: Props) {
  const e = entry(name);
  const sorted = [...e.widths].sort((a, b) => a - b);
  const fallback = sorted[Math.min(1, sorted.length - 1)];
  const img = (
    <img
      src={`/img/${name}-${fallback}.webp`}
      srcSet={srcSetOf(name)}
      sizes={sizes}
      width={e.w}
      height={e.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      style={style}
      draggable={false}
    />
  );
  if (!mobile) return img;
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={srcSetOf(mobile)} sizes="100vw" />
      {img}
    </picture>
  );
}
