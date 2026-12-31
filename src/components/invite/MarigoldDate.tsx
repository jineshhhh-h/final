import { useEffect, useRef, useState, type PointerEvent } from "react";
import orange from "@/assets/marigold-orange.webp";
import yellow from "@/assets/marigold-yellow.webp";
import rust from "@/assets/marigold-rust.webp";
import { timeUntil, wedding, type Remaining } from "@/lib/wedding";

type Bloom = {
  x: number;
  y: number;
  r: number;
  a: number;
  vx: number;
  vy: number;
  va: number;
  life: number;
  hit: boolean;
  img: HTMLImageElement;
};

/** The date lies under a bed of marigolds that guests brush away. */
export function MarigoldDate() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const brush = useRef<(x: number, y: number, radius: number) => void>(() => {});
  const clearAll = useRef<() => void>(() => {});
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images = [orange, yellow, orange, rust].map((a) => {
      const img = new Image();
      img.src = a;
      return img;
    });
    let blooms: Bloom[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    let done = false;

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      for (const b of blooms) {
        if (b.life <= 0 || !b.img.naturalWidth) continue;
        ctx.save();
        ctx.globalAlpha = Math.min(1, b.life * 1.6);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.a);
        const s = b.r * 2 * (0.6 + 0.4 * b.life);
        ctx.drawImage(b.img, -s / 2, -s / 2, s, s);
        ctx.restore();
      }
    };
    const step = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      let moving = false;
      for (const b of blooms) {
        if (!b.hit || b.life <= 0) continue;
        moving = true;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 420 * dt;
        b.a += b.va * dt;
        b.life -= dt * 1.15;
      }
      paint();
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const run = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const push = (b: Bloom, x: number, y: number) => {
      const angle = Math.atan2(b.y - y, b.x - x);
      const speed = 130 + Math.random() * 190;
      b.hit = true;
      b.vx = Math.cos(angle) * speed;
      b.vy = Math.sin(angle) * speed - 90;
      b.va = (Math.random() - 0.5) * 9;
      if (calm) b.life = 0;
    };
    const finish = () => {
      done = true;
      for (const b of blooms) if (!b.hit) push(b, w / 2, h * 0.55);
      run();
      setRevealed(true);
    };
    const lay = () => {
      const box = canvas.getBoundingClientRect();
      if (!box.width || done || (box.width === w && box.height === h)) return;
      w = box.width;
      h = box.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = w < 500 ? 31 : 42;
      const inset = r + 34;
      const cols = Math.ceil((w - inset * 2) / (r * 1.22));
      const rows = Math.ceil((h - inset * 2) / (r * 1.12));
      blooms = [];
      for (let j = 0; j <= rows; j++)
        for (let i = 0; i <= cols; i++) {
          const img = images[Math.floor(Math.random() * images.length)];
          if (!img) continue;
          blooms.push({
            x:
              inset +
              ((w - inset * 2) * (i + (j % 2 ? 0.25 : -0.25))) / cols +
              (Math.random() - 0.5) * 12,
            y: inset + ((h - inset * 2) * j) / rows + (Math.random() - 0.5) * 12,
            r: r * (0.86 + Math.random() * 0.3),
            a: Math.random() * 6.3,
            vx: 0,
            vy: 0,
            va: 0,
            life: 1,
            hit: false,
            img,
          });
        }
      blooms.sort(() => Math.random() - 0.5);
      paint();
    };
    brush.current = (x, y, radius) => {
      if (done) return;
      for (const b of blooms) if (!b.hit && Math.hypot(b.x - x, b.y - y) < radius) push(b, x, y);
      if (blooms.filter((b) => b.hit).length > blooms.length * 0.5) finish();
      else run();
    };
    clearAll.current = finish;
    for (const img of images) img.addEventListener("load", paint);
    const sizes = new ResizeObserver(lay);
    sizes.observe(canvas);
    lay();
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      for (const img of images) img.removeEventListener("load", paint);
    };
  }, []);

  const at = (e: PointerEvent<HTMLCanvasElement>, radius: number) => {
    const box = e.currentTarget.getBoundingClientRect();
    brush.current(e.clientX - box.left, e.clientY - box.top, radius);
  };

  return (
    <section className="maroon px-5 py-16 text-center md:py-20" aria-labelledby="date-title">
      <h2 id="date-title" className="heading">
        The day is hiding here
      </h2>
      <p className="mt-3 text-lg text-gold-pale" aria-live="polite">
        {revealed
          ? "Now you know. Keep it free for us."
          : "Brush the marigolds away with your finger"}
      </p>

      <div className="date-bed" data-revealed={revealed}>
        <div className="date-face">
          <p lang="gu" className="font-gujarati text-2xl">
            મંગળવાર
          </p>
          <p className="date-number">
            2<sup>nd</sup>
          </p>
          <p className="font-display text-3xl md:text-4xl">February 2027</p>
          <p lang="gu" className="mt-3 text-lg">
            સંવત ૨૦૮૩ · પોષ વદ બારસ
          </p>
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          onPointerDown={(e) => at(e, 82)}
          onPointerMove={(e) => at(e, 46)}
        />
      </div>

      <button
        type="button"
        className="quiet-link"
        data-gone={revealed}
        disabled={revealed}
        onClick={() => clearAll.current()}
      >
        or let the breeze do it
      </button>

      <Countdown />
    </section>
  );
}

function Countdown() {
  const [left, setLeft] = useState<Remaining | null | undefined>(undefined);
  useEffect(() => {
    const tick = () => setLeft(timeUntil(wedding.hastMelapAt, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left === null)
    return <p className="countdown">The hands are joined. Thank you for your blessings.</p>;

  const parts: [string, string][] = [
    [String(left?.days ?? "–"), "days"],
    [String(left?.hours ?? "–"), "hours"],
    [String(left?.minutes ?? "–"), "minutes"],
    [String(left?.seconds ?? "–").padStart(2, "0"), "seconds"],
  ];
  return (
    <div className="countdown" role="timer">
      {parts.map(([value, unit]) => (
        <span key={unit} className="countdown-part">
          <b>{value}</b> {value === "1" ? unit.slice(0, -1) : unit}
        </span>
      ))}
      <span className="countdown-end">until their hands are joined</span>
    </div>
  );
}
