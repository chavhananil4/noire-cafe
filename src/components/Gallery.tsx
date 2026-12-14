"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Media from "./Media";
import { GALLERY } from "@/lib/content";
import { getLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  // Desktop: pin the section and move the track sideways as the page scrolls.
  // Everywhere else the track is a normal swipeable, snap-scrolling row (see globals.css).
  useEffect(() => {
    const sectionEl = section.current;
    const viewportEl = viewport.current;
    const trackEl = track.current;
    if (!sectionEl || !viewportEl || !trackEl) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
      const tween = gsap.to(trackEl, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback((dir: 1 | -1) => {
    setOpenIndex((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length));
  }, []);

  // Lightbox: keyboard control and page-scroll lock.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const lenis = getLenis();
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.style.overflow = previous;
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : GALLERY[openIndex];

  return (
    <section ref={section} id="gallery" className="relative flex flex-col justify-center bg-espresso py-24 lg:h-screen lg:py-0">
      <div className="px-6 md:px-14">
        <div className="mx-auto flex max-w-[100rem] items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-normal leading-none text-crema">The room, the cup, the hour</h2>
          <p className="hidden max-w-[16rem] text-[0.9rem] text-steam lg:block">Scroll to move through the gallery. Select any image to see it larger.</p>
        </div>
      </div>

      <div ref={viewport} className="gallery-viewport mt-12 lg:mt-14" tabIndex={-1}>
        <ul ref={track} className="flex w-max gap-5 px-6 md:gap-8 md:px-14 lg:pr-[12vw]">
          {GALLERY.map((item, i) => (
            <li key={item.id} className="w-[84vw] shrink-0 snap-center md:w-[62vw] lg:w-[54vw] lg:max-w-[62rem]">
              <motion.button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Open ${item.title}`}
                className="group relative block h-[58svh] w-full overflow-hidden text-left lg:h-[62vh]"
                initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              >
                <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]">
                  <Media art={item.art} photo={item.photo} label={item.title} sizes="(min-width: 1024px) 54vw, 84vw" />
                </div>
                <span className="absolute inset-3 border border-champagne/0 transition-colors duration-500 group-hover:border-champagne/60" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/90 to-transparent p-6 pt-20">
                  <span className="block font-display text-2xl text-crema md:text-3xl">{item.title}</span>
                  <span className="mt-1 block max-w-[34ch] translate-y-1 text-[0.9rem] text-steam transition-transform duration-500 group-hover:translate-y-0">
                    {item.caption}
                  </span>
                </span>
              </motion.button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 hidden px-14 lg:block" aria-hidden="true">
        <span className="relative block h-px w-full bg-crema/15">
          <span ref={bar} className="absolute inset-0 origin-left bg-champagne" style={{ transform: "scaleX(0)" }} />
        </span>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/95 p-4 backdrop-blur-sm md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          >
            <motion.figure
              key={active.id}
              className="relative h-full max-h-[86vh] w-full max-w-5xl overflow-hidden"
              initial={reduce ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Media art={active.art} photo={active.photo} label={active.title} sizes="90vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/90 to-transparent p-6 pt-24">
                <span className="block font-display text-3xl text-crema">{active.title}</span>
                <span className="text-steam">{active.caption}</span>
              </figcaption>
            </motion.figure>

            <button
              ref={closeButton}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-4 top-4 grid h-12 w-12 place-items-center border border-champagne/40 text-crema transition-colors hover:border-champagne hover:text-champagne md:right-8 md:top-8"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2 2l14 14M16 2L2 16" />
              </svg>
            </button>
            {(["prev", "next"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(dir === "next" ? 1 : -1);
                }}
                aria-label={dir === "next" ? "Next image" : "Previous image"}
                className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-champagne/40 text-crema transition-colors hover:border-champagne hover:text-champagne ${
                  dir === "next" ? "right-4 md:right-8" : "left-4 md:left-8"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={dir === "next" ? "M6 2l7 7-7 7" : "M12 2L5 9l7 7"} />
                </svg>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
