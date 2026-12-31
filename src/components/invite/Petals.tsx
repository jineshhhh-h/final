import { useEffect, useRef } from "react";
import rose from "@/assets/petal-rose.webp";
import marigold from "@/assets/petal-marigold.webp";
import jasmine from "@/assets/jasmine.webp";

type Petal = {
  x: number;
  y: number;
  size: number;
  fall: number;
  sway: number;
  phase: number;
  turn: number;
  img: HTMLImageElement;
};

/** One shower of petals, released when the doors open. */
export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const images = [rose, marigold, marigold, jasmine].map((a) => {
      const img = new Image();
      img.src = a;
      return img;
    });
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    const petals: Petal[] = [];
    const count = Math.min(90, Math.round(w / 9));
    for (let i = 0; i < count; i++) {
      const img = images[i % images.length];
      if (!img) continue;
      petals.push({
        x: Math.random() * w,
        y: -30 - Math.random() * h * 1.3,
        size: 11 + Math.random() * 15,
        fall: 70 + Math.random() * 90,
        sway: 14 + Math.random() * 30,
        phase: Math.random() * 6.3,
        turn: (Math.random() - 0.5) * 3,
        img,
      });
    }
    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      let falling = false;
      for (const p of petals) {
        p.y += p.fall * dt;
        p.phase += dt * 1.6;
        if (p.y > h + 40) continue;
        falling = true;
        if (!p.img.complete || !p.img.naturalWidth) continue;
        ctx.save();
        ctx.translate(p.x + Math.sin(p.phase) * p.sway, p.y);
        ctx.rotate(p.phase * p.turn);
        ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.phase * 1.3)));
        const height = (p.size * p.img.naturalHeight) / p.img.naturalWidth;
        ctx.drawImage(p.img, -p.size / 2, -height / 2, p.size, height);
        ctx.restore();
      }
      if (falling) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 size-full"
    />
  );
}
