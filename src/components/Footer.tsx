import { BRAND, NAV } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-champagne/15 bg-espresso px-6 py-14 md:px-14">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none tracking-[0.04em] text-crema">{BRAND.word}</p>
          <p className="mt-3 text-steam">{BRAND.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.85rem] tracking-[0.12em]">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-crema/70 transition-colors hover:text-champagne">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-[88rem] text-[0.8rem] text-steam/70">© 2026 {BRAND.name}. All rights reserved.</p>
    </footer>
  );
}
