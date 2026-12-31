import { useEffect, type RefObject } from "react";

/**
 * Writes --p (0 to 1) on the element as it is scrolled.
 * "pinned": 0 when its top meets the top of the screen, 1 when its end does.
 * "through": 0 when its top reaches 70% of the screen, 1 when its bottom does.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, mode: "pinned" | "through") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === "pinned"
          ? -box.top / Math.max(1, box.height - vh)
          : (vh * 0.7 - box.top) / box.height;
      el.style.setProperty("--p", Math.min(1, Math.max(0, raw)).toFixed(4));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const sizes = new ResizeObserver(queue);
    sizes.observe(el);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ref, mode]);
}
