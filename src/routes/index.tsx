import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { MarigoldDate } from "@/components/invite/MarigoldDate";
import { Petals } from "@/components/invite/Petals";
import { Portal } from "@/components/invite/Portal";
import {
  Blessing,
  Closing,
  Couple,
  Families,
  Hosts,
  Schedule,
  Venue,
} from "@/components/invite/Sections";

const title = "Yash weds Maansi · 2 February 2027";
const description =
  "Open the doors: you are invited to the wedding of Yash and Maansi, Tuesday 2 February 2027, Dadar, Mumbai.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  // The page stays still until the doors are opened.
  useEffect(() => {
    if (open) return;
    const root = document.documentElement;
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            seen.unobserve(e.target);
          }
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  const play = () => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.45;
    el.play().catch(() => setPlaying(false));
  };

  return (
    <main>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="jharokha" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V.44 C-.01,.36 .03,.31 .09,.3 C.07,.22 .13,.165 .21,.17 C.22,.095 .3,.07 .37,.085 C.43,.07 .47,.045 .5,0 C.53,.045 .57,.07 .63,.085 C.7,.07 .78,.095 .79,.17 C.87,.165 .93,.22 .91,.3 C.97,.31 1.01,.36 1,.44 V1 Z" />
        </clipPath>
      </svg>
      <audio
        ref={audio}
        src="/wedding-music.mp3"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <Portal
        open={open}
        onOpen={() => {
          setOpen(true);
          play();
        }}
      />
      {open && <Petals />}
    <div inert={!open} style={{ display: open ? "block" : "none" }}>
        <Blessing />
        <Couple />
        <Families />
        <MarigoldDate />
        <Schedule />
        <Venue />
        <Hosts />
        <Closing />
      </div>

      {open && (
        <button
          type="button"
          className="music"
          aria-label={playing ? "Pause the music" : "Play the music"}
          onClick={() => (playing ? audio.current?.pause() : play())}
        >
          {playing ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </button>
      )}
    </main>
  );
}
