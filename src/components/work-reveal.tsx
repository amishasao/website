"use client";

import { animate, utils } from "animejs";
import { useEffect, useRef } from "react";

// Wraps the Work grid. Each direct child (a tile) starts hidden and springs in
// the first time it scrolls into view. Tiles that enter together cascade out
// from their shared center, so on desktop the bento blooms from the middle and
// on mobile the single column reveals one tile at a time as you scroll.
export function WorkReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const tiles = Array.from(grid.children) as HTMLElement[];
    const show = (els: HTMLElement[]) =>
      els.forEach((el) => (el.dataset.revealed = ""));

    // The CSS only hides tiles when motion is allowed, but mark them anyway
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(tiles);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const batch = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement);
        if (batch.length === 0) return;
        batch.forEach((el) => observer.unobserve(el));
        reveal(batch);
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    function reveal(batch: HTMLElement[]) {
      // Delay grows with distance from the batch's center
      const rects = batch.map((el) => el.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left));
      const right = Math.max(...rects.map((r) => r.right));
      const top = Math.min(...rects.map((r) => r.top));
      const bottom = Math.max(...rects.map((r) => r.bottom));
      const cx = (left + right) / 2;
      const cy = (top + bottom) / 2;
      const dist = rects.map((r) =>
        Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy)
      );
      const maxDist = Math.max(...dist, 1);

      // The tiles' own CSS transitions would fight anime's per-frame updates
      batch.forEach((el) => (el.style.transition = "none"));

      animate(batch, {
        opacity: { from: 0, to: 1, duration: 450, ease: "out(3)" },
        y: { from: 36, to: 0 },
        scale: { from: 0.92, to: 1 },
        rotate: { from: (_?: unknown, i = 0) => (i % 2 ? 2 : -2), to: 0 },
        duration: 900,
        ease: "outBack(1.3)",
        delay: (_?: unknown, i = 0) => (dist[i] / maxDist) * 260,
        onComplete: (anim) => {
          // Hand control back to CSS so the hover effects work again
          show(batch);
          utils.cleanInlineStyles(anim);
          batch.forEach((el) => el.style.removeProperty("transition"));
        },
      });
    }

    tiles.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-work-reveal className={className}>
      {children}
    </div>
  );
}
