import { REVIEWS } from "@/lib/content";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" className={i < rating ? "text-champagne" : "text-crema/20"}>
          <path fill="currentColor" d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </span>
  );
}

export default function Reviews() {
  // The list is doubled so the marquee can loop seamlessly. The copy is hidden from assistive tech.
  const loop = [...REVIEWS, ...REVIEWS];
  return (
    <section id="reviews" className="overflow-hidden bg-roast py-28 md:py-40" aria-labelledby="reviews-title">
      <div className="px-6 md:px-14">
        <div className="mx-auto max-w-[100rem]">
          <h2 id="reviews-title" className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-normal leading-none text-crema">
            Kind words
          </h2>
        </div>
      </div>

      <div className="marquee mt-16 pb-6">
        <ul className="marquee-track gap-6 px-3 md:gap-8">
          {loop.map((r, i) => (
            <li
              key={`${r.id}-${i}`}
              aria-hidden={i >= REVIEWS.length ? true : undefined}
              className={`w-[82vw] shrink-0 md:w-[26rem] ${i % 2 === 1 ? "md:translate-y-8" : ""}`}
            >
              <figure className="relative h-full border border-champagne/20 bg-espresso/60 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-champagne/60 md:p-10">
                <span className="absolute right-7 top-2 font-display text-8xl leading-none text-champagne/20" aria-hidden="true">
                  “
                </span>
                <Stars rating={r.rating} />
                <blockquote className="mt-6 font-display text-[1.3rem] leading-snug text-crema">{r.quote}</blockquote>
                <figcaption className="mt-8 border-t border-champagne/15 pt-5">
                  <span className="block text-crema">{r.name}</span>
                  <span className="text-[0.85rem] text-steam">{r.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
