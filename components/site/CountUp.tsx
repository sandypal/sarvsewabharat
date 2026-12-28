"use client";

import { useEffect, useRef } from "react";

/** Counts up to a value such as "12,426" or "134+" when it comes into view. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const target = Number(value.replace(/\D/g, ""));
    if (!node || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const suffix = value.replace(/[\d,]/g, "");
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const begin = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - begin) / 1400, 0), 1);
        const eased = 1 - (1 - progress) ** 3;
        node.textContent = progress === 1 ? value : Math.round(target * eased).toLocaleString("en-IN") + suffix;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>{value}</span>
    </>
  );
}
