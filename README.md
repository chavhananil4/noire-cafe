# NOIRÉ CAFE

Luxury 3D coffee house website. Built from the `cafe-3d-scroll-main` project (Next.js 16, React 19, Tailwind 4,
React Three Fiber, GSAP + ScrollTrigger, Framer Motion, Lenis). No dependencies were added or changed.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
npm run typecheck  # new: tsc --noEmit
```

> `next.config.ts` still has `typescript.ignoreBuildErrors: true` from the original project.
> Run `npm run typecheck`, fix anything it reports, then delete that line.

## Where things are

| Path | What it does |
| --- | --- |
| `src/lib/content.ts` | All copy, menu, prices, reviews, gallery, contact details. Everything marked PLACEHOLDER needs real data. |
| `src/lib/reservation.ts` | Reservation validation rules (pure functions). |
| `src/components/Hero.tsx` + `three/HeroScene.tsx` | 3D cup, steam, floating beans, mouse parallax, animated wordmark. |
| `src/components/Journey.tsx` + `three/JourneyScene.tsx` | Scroll-controlled 3D scene: beans, pour, steam, rotation, camera path. |
| `src/components/three/` | Shared 3D pieces: `CupModel`, `Steam`, `Beans`, `StudioLights`, `SceneFrame`. |
| `src/components/Gallery.tsx` | Pinned horizontal gallery (desktop), swipe row (mobile), lightbox. |
| `src/components/Reservation.tsx` | Validated reservation form. |
| `src/components/SmoothScroll.tsx` | Lenis, synced to the GSAP ticker. |
| `src/app/globals.css` | Design tokens (colours, fonts) and shared CSS. |

## Adding real photography

The site ships with gold line illustrations instead of photos. To use a real photo, put it in `public/photos/`
and set `photo: "/photos/espresso.jpg"` on the matching item in `src/lib/content.ts` (menu items and gallery items).
The story section uses the `window` and `beans` illustrations via `src/components/About.tsx`.

## Reservations

There is no backend. After validation, the form shows a confirmation that says so, and offers
"Email this request" (a `mailto:` link to `CONTACT.email`) and "Copy details". Connect a real booking service
or API route in `Reservation.tsx` (`onSubmit`) when you have one.

## Performance and accessibility

- 3D scenes load only in the browser, render only while on screen, and fall back to an illustration if WebGL is missing or fails.
- Phones and touch devices get fewer beans/steam particles, a lower pixel ratio and no antialiasing (`src/hooks/useSceneQuality.ts`).
- `prefers-reduced-motion`: no smooth scrolling, no autonomous 3D motion, no pinned gallery, no marquee, no reveal animations.
