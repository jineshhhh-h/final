import { useRef } from "react";
import arch from "@/assets/arch.webp";
import wall from "@/assets/wall.webp";
import doorLeft from "@/assets/door-left.webp";
import doorRight from "@/assets/door-right.webp";
import medallion from "@/assets/medallion.webp";
import ganesha from "@/assets/ganesha.webp";
import lake from "@/assets/lake.webp";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function Portal({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pinned");

  return (
    <section ref={ref} className="portal" data-open={open} aria-label="Yash weds Maansi">
      <div className="portal-stage">
        <img src={lake} alt="" className="portal-lake" />
        <div className="portal-scene">
          <img src={arch} alt="" className="absolute inset-0 size-full" fetchPriority="high" />

          <div className="portal-words" aria-hidden={!open}>
            <img
              src={ganesha}
              alt="Lord Ganesha seated on a lotus"
              className="portal-ganesha"
            />
            <p lang="gu" className="portal-shubh">
              શુભ વિવાહ
            </p>
            <h1 className="portal-names">
              <span>Yash</span>
              <span className="portal-amp">&amp;</span>
              <span>Maansi</span>
            </h1>
            <p className="portal-date">
              Tuesday, 2 February 2027
              <br />
              Dadar, Mumbai
            </p>
          </div>

          <div className="portal-front" aria-hidden="true">
            <img
              src={wall}
              alt=""
              className="absolute inset-0 size-full"
              fetchPriority="high"
            />
            <div className="portal-glow" />
            <img src={doorLeft} alt="" className="door door-left" fetchPriority="high" />
            <img src={doorRight} alt="" className="door door-right" fetchPriority="high" />
            <img src={medallion} alt="" className="medallion" />
          </div>
        </div>

        <p className="portal-scroll" aria-hidden={!open}>
          Scroll to step inside
          <i />
        </p>
        {!open && (
          <button
            type="button"
            className="portal-button"
            onClick={onOpen}
            aria-label="Open the invitation"
          >
            <span className="portal-plate">
              <b lang="gu">પધારો</b>
              <em>Tap to open the doors</em>
            </span>
          </button>
        )}
        <div className="portal-veil" />
      </div>
    </section>
  );
}
