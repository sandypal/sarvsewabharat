"use client";

import { useEffect, useRef } from "react";

/**
 * Fades content in the first time it is scrolled into view. The content is
 * visible in the HTML, so it still shows without JavaScript, and nothing is
 * hidden for visitors who prefer reduced motion.
 */
export default function Reveal({
  children, className, delay = 0, effect = "rise",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  effect?: "rise" | "grow" | "leaf-left" | "leaf-right" | "sprout";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} data-effect={effect} className={className} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
