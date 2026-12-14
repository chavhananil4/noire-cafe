import { BRAND, CONTACT, SOCIAL } from "@/lib/content";

function SocialIcon({ name }: { name: string }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true } as const;
  if (name === "Instagram") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg {...common}>
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

/** Stand-in map. Replace the inner <svg> with a Google Maps <iframe> once you have an address. */
function MapPlaceholder() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden border border-champagne/20 bg-roast lg:aspect-auto lg:h-full lg:min-h-[22rem]" role="img" aria-label="Map placeholder. A Google Map will appear here once the address is added.">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect width="400" height="300" fill="#241610" />
        <g stroke="#3b2619" strokeWidth="10" fill="none" strokeLinecap="round">
          <path d="M-10 90 L410 60" />
          <path d="M-10 200 L410 230" />
          <path d="M90 -10 L110 310" />
          <path d="M270 -10 L250 310" />
          <path d="M-10 150 C100 130 300 170 410 140" />
        </g>
        <path d="M-10 270 C80 240 160 280 260 250 S380 240 410 260 V310 H-10Z" fill="#2e1d12" />
        <g transform="translate(200 140)">
          <circle r="34" fill="#dcbd82" fillOpacity="0.12" />
          <path d="M0 -26 a14 14 0 0 1 14 14 c0 12 -14 26 -14 26 s-14 -14 -14 -26 a14 14 0 0 1 14 -14z" fill="#dcbd82" />
          <circle cy="-12" r="5" fill="#170d08" />
        </g>
      </svg>
      <p className="absolute bottom-4 left-4 bg-espresso/80 px-3 py-1.5 text-[0.8rem] tracking-[0.12em] text-steam">Map placeholder</p>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="bg-roast px-6 py-28 md:px-14 md:py-40">
      <div className="mx-auto grid max-w-[88rem] gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.4rem)] font-normal leading-none text-crema">Find us</h2>
          <dl className="mt-12 divide-y divide-champagne/15 border-y border-champagne/15">
            <div className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-display text-lg italic text-champagne">Address</dt>
              <dd className="text-crema">
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-display text-lg italic text-champagne">Telephone</dt>
              <dd>
                <a href={CONTACT.phoneHref} className="text-crema transition-colors hover:text-champagne">
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-display text-lg italic text-champagne">Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`} className="break-all text-crema transition-colors hover:text-champagne">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-display text-lg italic text-champagne">Hours</dt>
              <dd className="text-crema">
                {CONTACT.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.time}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <ul className="mt-10 flex gap-3" aria-label={`${BRAND.name} on social media`}>
            {SOCIAL.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${BRAND.name} on ${s.name} (opens in a new tab)`}
                  className="grid h-12 w-12 place-items-center border border-champagne/30 text-crema transition-colors hover:border-champagne hover:bg-champagne hover:text-espresso"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <MapPlaceholder />
      </div>
    </section>
  );
}
