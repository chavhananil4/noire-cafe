"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JourneySceneWrapper from "./JourneySceneWrapper";
import { JOURNEY } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-controlled 3D experience. The outer element is tall; the inner stage is sticky.
 * ScrollTrigger writes scroll progress into a ref that the 3D scene reads every frame,
 * so scrolling never triggers React renders (only the four captions change state).
 */
export default function Journey() {
  const outer = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const railFill = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
        if (railFill.current) railFill.current.style.transform = `scaleY(${self.progress})`;
        const next = Math.min(JOURNEY.length - 1, Math.floor(self.progress * JOURNEY.length));
        setScene((prev) => (prev === next ? prev : next));
      },
    });
    return () => trigger.kill();
  }, []);

  const current = JOURNEY[scene];
  const last = scene === JOURNEY.length - 1;

  return (
    <section id="experience" aria-label="The coffee experience">
      <div ref={outer} className="relative h-[430vh] md:h-[520vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-espresso">
          <div className="hero-glow absolute inset-0 opacity-80" aria-hidden="true" />
          <div className="absolute inset-0">
            <JourneySceneWrapper progress={progress} />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-espresso via-espresso/80 to-transparent md:h-[45%]" aria-hidden="true" />

          <div className="absolute inset-x-0 bottom-0 px-6 pb-12 md:px-14 md:pb-20">
            <div className="mx-auto flex max-w-[100rem] items-end justify-between gap-10">
              <div className="min-h-[13rem] max-w-xl" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.title}
                    initial={reduce ? false : { opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-normal leading-none text-crema">{current.title}</h2>
                    <p className="mt-5 max-w-[34ch] text-[1.05rem] text-crema/80">{current.text}</p>
                    {last && (
                      <button
                        type="button"
                        onClick={() => scrollToId("reserve")}
                        className="pointer-events-auto mt-7 border border-champagne bg-champagne px-8 py-3 text-[0.8rem] tracking-[0.2em] text-espresso transition-colors hover:bg-transparent hover:text-champagne"
                      >
                        Reserve a table
                      </button>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="hidden items-center gap-4 md:flex" aria-hidden="true">
                <ol className="flex h-48 flex-col justify-between text-right text-[0.75rem] tracking-[0.16em]">
                  {JOURNEY.map((s, i) => (
                    <li key={s.title} className={i === scene ? "text-champagne" : "text-steam/60"}>
                      {s.title.replace("The ", "")}
                    </li>
                  ))}
                </ol>
                <span className="relative h-48 w-px bg-crema/15">
                  <span ref={railFill} className="absolute inset-0 origin-top bg-champagne" style={{ transform: "scaleY(0)" }} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
