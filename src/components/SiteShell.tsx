"use client";

import { useCallback, useState, type ReactNode } from "react";
import Navbar from "./Navbar";
import Preloader from "./Preloader";
import SiteAnimationsWrapper from "./SiteAnimationsWrapper";
import SmoothScroll from "./SmoothScroll";
import { ReadyContext } from "./ready-context";

export default function SiteShell({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  return (
    <ReadyContext.Provider value={ready}>
      <a
        href="#main"
        className="sr-only z-[110] bg-champagne px-4 py-2 text-espresso focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Preloader onDone={handleDone} />
      <SmoothScroll />
      <SiteAnimationsWrapper />
      <Navbar />
      <main id="main">{children}</main>
    </ReadyContext.Provider>
  );
}
