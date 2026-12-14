"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/content";

const MIN_VISIBLE_MS = 1700;
const FADE_MS = 900;

/** Brand intro. Waits for web fonts, shows for a minimum time, then reveals the page. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minimum = reduce ? 250 : MIN_VISIBLE_MS;
    let cancelled = false;
    let fadeTimer: ReturnType<typeof setTimeout>;
    let goneTimer: ReturnType<typeof setTimeout>;

    const start = Date.now();
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    // Never wait more than 3.5s for fonts.
    const guard = new Promise((resolve) => setTimeout(resolve, 3500));

    Promise.race([fontsReady, guard]).then(() => {
      if (cancelled) return;
      const wait = Math.max(0, minimum - (Date.now() - start));
      fadeTimer = setTimeout(() => {
        setPhase("fade");
        onDone();
        goneTimer = setTimeout(() => setPhase("gone"), reduce ? 0 : FADE_MS);
      }, wait);
    });

    return () => {
      cancelled = true;
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
    };
  }, [onDone]);

  if (phase === "gone") return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#100804]"
      style={{
        opacity: phase === "fade" ? 0 : 1,
        transition: `opacity ${FADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        pointerEvents: phase === "fade" ? "none" : "all",
      }}
      role="status"
      aria-live="polite"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 55% 40% at 50% 50%, rgba(220,189,130,0.12), transparent 70%)" }}
      />
      <p
        className="font-display text-[clamp(3rem,10vw,6.5rem)] leading-none tracking-[0.12em] text-crema opacity-0"
        style={{ animation: "preloader-rise 1s cubic-bezier(0.16,1,0.3,1) 0.15s forwards" }}
      >
        {BRAND.word}
      </p>
      <p
        className="mt-3 text-xs tracking-[0.7em] text-champagne opacity-0"
        style={{ animation: "preloader-rise 0.8s ease 0.45s forwards" }}
      >
        CAFE
      </p>
      <div
        className="mt-12 h-px w-36 overflow-hidden bg-crema/10 opacity-0"
        style={{ animation: "preloader-rise 0.8s ease 0.6s forwards" }}
      >
        <div
          className="h-full origin-left bg-champagne"
          style={{ animation: "preloader-bar 1.6s cubic-bezier(0.4,0,0.2,1) 0.5s forwards", transform: "scaleX(0)" }}
        />
      </div>
      <span className="sr-only">Loading NOIRÉ CAFE</span>
    </div>
  );
}
