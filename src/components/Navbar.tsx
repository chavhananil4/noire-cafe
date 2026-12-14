"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import { BRAND, NAV } from "@/lib/content";
import { getLenis, scrollToId } from "@/lib/scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Highlight the link for the section currently in the middle of the viewport.
  useEffect(() => {
    const targets = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  // Close on Escape and freeze page scroll while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const lenis = getLenis();
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.style.overflow = previous;
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToId(id), 160);
    } else {
      scrollToId(id);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled && !open
            ? "border-b border-champagne/15 bg-espresso/75 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[100rem] items-center justify-between px-6 md:px-14">
          <a href="#home" onClick={go("home")} className="font-display text-xl tracking-[0.22em] text-crema" aria-label={`${BRAND.name}, back to top`}>
            NOIRÉ <span className="text-champagne">CAFE</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={`group relative py-2 text-[0.8rem] tracking-[0.16em] transition-colors ${
                  active === item.id ? "text-champagne" : "text-crema/70 hover:text-crema"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-champagne transition-transform duration-500 ${
                    active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#reserve"
              onClick={go("reserve")}
              className="hidden border border-champagne/60 px-5 py-2 text-[0.75rem] tracking-[0.18em] text-champagne transition-colors hover:bg-champagne hover:text-espresso md:inline-block"
            >
              Reserve
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative grid h-11 w-11 place-items-center md:hidden"
            >
              <motion.span
                className="absolute h-px w-6 bg-crema"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.35 }}
              />
              <motion.span
                className="absolute h-px w-6 bg-crema"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.35 }}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-espresso px-8 md:hidden"
            initial={{ clipPath: "circle(0px at 88% 36px)" }}
            animate={{ clipPath: "circle(160% at 88% 36px)" }}
            exit={{ clipPath: "circle(0px at 88% 36px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.25 + i * 0.07, duration: 0.5 } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    className={`block py-2 font-display text-[2.6rem] leading-tight ${active === item.id ? "text-champagne" : "text-crema"}`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#reserve"
              onClick={go("reserve")}
              className="mt-10 self-start border border-champagne px-7 py-3 text-sm tracking-[0.18em] text-champagne"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.8 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
            >
              Reserve a table
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
