/**
 * The site is a static export, so there is no image server. The build writes a
 * copy of each photo at every width in next.config.ts (scripts/resize-images.mjs)
 * and this loader points to them. `next dev` has no copies and uses the original.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV !== "production" || !/^\/_next\/static\/media\/.+\.webp$/.test(src)) return src;
  return src.replace(/\.webp$/, `.w${width}.webp`);
}
