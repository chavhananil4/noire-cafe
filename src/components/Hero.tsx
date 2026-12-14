"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useContext } from "react";
import HeroSceneWrapper from "./HeroSceneWrapper";
import { ReadyContext } from "./ready-context";
import { BRAND } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";

const letter: Variants = {
  hidden: { y: "108%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 1.1, delay: 0.1 + i * 0.09, ease: [0.16, 1, 0.3, 1] },
  }),
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] } }),
};

export default function Hero() {
  const ready = useContext(ReadyContext);
  const reduce = useReducedMotion();
  const state = ready || reduce ? "show" : "hidden";

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="hero-glow absolute inset-0 -z-20" aria-hidden="true" />

      {/* The wordmark sits behind the 3D canvas, so the cup overlaps it. */}
      <div className="pointer-events-none absolute inset-x-0 top-[12svh] -z-10 select-none text-center md:top-[10svh]">
        <h1 className="m-0">
          <span className="sr-only">{BRAND.name}</span>
          <span aria-hidden="true" className="flex justify-center font-display text-[clamp(4.6rem,22vw,20rem)] font-normal leading-[0.9] tracking-[-0.02em] text-crema">
            {BRAND.word.split("").map((char, i) => (
              <span key={`${char}-${i}`} className="inline-block overflow-hidden pb-[0.06em]">
                <motion.span className="inline-block" custom={i} variants={letter} initial="hidden" animate={state}>
                  {char}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>
        <motion.p
          aria-hidden="true"
          className="mt-1 pl-[0.9em] text-[clamp(0.7rem,1.6vw,1.1rem)] tracking-[0.9em] text-champagne"
          variants={rise}
          custom={0.9}
          initial="hidden"
          animate={state}
        >
          CAFE
        </motion.p>
      </div>

      <div className="absolute inset-0 z-0">
        <HeroSceneWrapper />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[48%] bg-gradient-to-t from-espresso via-espresso/75 to-transparent" aria-hidden="true" />

      <div className="relative z-10 mt-auto grid items-end gap-8 px-6 pb-10 md:grid-cols-[1fr_auto] md:px-14 md:pb-14">
        <div>
          <motion.p
            className="max-w-[18ch] font-display text-[clamp(1.7rem,3.6vw,3.2rem)] leading-[1.12] text-crema"
            variants={rise}
            custom={1.15}
            initial="hidden"
            animate={state}
          >
            {BRAND.tagline}
          </motion.p>
          <motion.div variants={rise} custom={1.35} initial="hidden" animate={state} className="mt-7">
            <button
              type="button"
              onClick={() => scrollToId("menu")}
              className="group relative overflow-hidden border border-champagne bg-champagne px-9 py-3.5 text-[0.8rem] font-normal tracking-[0.2em] text-espresso transition-colors duration-500 hover:bg-transparent hover:text-champagne"
            >
              Explore Menu
            </button>
          </motion.div>
        </div>

        <motion.button
          type="button"
          onClick={() => scrollToId("story")}
          aria-label="Scroll down to our story"
          className="hidden flex-col items-center gap-3 text-[0.7rem] tracking-[0.3em] text-steam transition-colors hover:text-champagne md:flex"
          variants={rise}
          custom={1.6}
          initial="hidden"
          animate={state}
        >
          Scroll
          <span className="relative block h-14 w-px overflow-hidden bg-crema/15">
            <span data-cue className="absolute inset-x-0 top-0 h-1/2 bg-champagne" style={{ animation: "scroll-cue 2.2s cubic-bezier(0.6,0,0.3,1) infinite" }} />
          </span>
        </motion.button>
      </div>
    </section>
  );
}
