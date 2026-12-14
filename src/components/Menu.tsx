"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import Media from "./Media";
import { CURRENCY, MENU, type MenuCategory } from "@/lib/content";

type Filter = "all" | MenuCategory;

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "pastry", label: "Pastry & dessert" },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: CURRENCY });

export default function Menu() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();
  const items = useMemo(() => (filter === "all" ? MENU : MENU.filter((m) => m.category === filter)), [filter]);

  return (
    <section id="menu" className="relative bg-roast px-6 py-28 md:px-14 md:py-40">
      <div className="mx-auto max-w-[100rem]">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-normal leading-none text-crema">Signature Menu</h2>
            <p className="mt-5 max-w-md text-steam">Made to order at the bar, one cup at a time.</p>
          </div>
          <div role="group" aria-label="Filter the menu" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`border px-5 py-2 text-[0.8rem] tracking-[0.14em] transition-colors ${
                  filter === f.id
                    ? "border-champagne bg-champagne text-espresso"
                    : "border-champagne/30 text-crema/80 hover:border-champagne hover:text-champagne"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout={!reduce} className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <article className="transition-transform duration-500 ease-out group-hover:-translate-y-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-champagne/15 transition-colors duration-500 group-hover:border-champagne/70">
                    <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]">
                      <Media art={item.art} photo={item.photo} label={`${item.name}, illustrated`} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 90vw" />
                    </div>
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[1.7rem] leading-tight text-crema">{item.name}</h3>
                    <p className="shrink-0 text-lg text-champagne">{money.format(item.price)}</p>
                  </div>
                  <p className="mt-2 max-w-[28ch] text-[0.95rem] text-steam">{item.description}</p>
                </article>
              </motion.li>
            ))}
            <motion.li
              key="note"
              layout={!reduce}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-end border-t border-champagne/20 pt-6 text-[0.95rem] text-steam md:col-span-1"
            >
              <p>Oat, almond and lactose-free milk on request. Tell us about allergies when you order.</p>
            </motion.li>
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
