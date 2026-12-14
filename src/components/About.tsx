"use client";

import { motion, useReducedMotion } from "framer-motion";
import ClipReveal from "./ClipReveal";
import Media from "./Media";
import { STORY } from "@/lib/content";

export default function About() {
  const reduce = useReducedMotion();
  const fade = {
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10% 0px" },
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section id="story" className="relative overflow-hidden px-6 py-28 md:px-14 md:py-40">
      <div className="mx-auto grid max-w-[88rem] items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-xl pb-16 lg:mx-0 lg:pb-24">
          <ClipReveal from="bottom">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <div data-parallax="28" className="absolute inset-[-6%]">
                <Media art="window" label="An arched cafe window glowing with warm light" sizes="(min-width: 1024px) 40vw, 90vw" />
              </div>
            </div>
          </ClipReveal>
          <ClipReveal from="left" delay={0.35} className="absolute -bottom-0 right-[-4%] w-[46%] md:right-[-8%]">
            <div className="relative aspect-square overflow-hidden border border-champagne/40 bg-espresso">
              <Media art="beans" label="Freshly roasted coffee beans" sizes="(min-width: 1024px) 20vw, 40vw" />
            </div>
          </ClipReveal>
        </div>

        <div>
          <motion.h2 {...fade} className="font-display text-[clamp(2.4rem,5.4vw,4.8rem)] font-normal leading-[1.05] text-crema">
            {STORY.heading}
          </motion.h2>
          <div className="mt-8 max-w-[34rem] space-y-5 text-[1.05rem] text-steam">
            {STORY.paragraphs.map((p, i) => (
              <motion.p key={i} {...fade} transition={{ ...fade.transition, delay: 0.1 + i * 0.1 }}>
                {p}
              </motion.p>
            ))}
          </div>

          <motion.dl {...fade} className="mt-12 max-w-[34rem] divide-y divide-champagne/15 border-y border-champagne/15">
            {STORY.quality.map((row) => (
              <div key={row.term} className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                <dt className="font-display text-lg italic text-champagne">{row.term}</dt>
                <dd className="text-crema/85">{row.detail}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
