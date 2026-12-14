"use client";

import { useMemo } from "react";
import { useMediaQuery, usePrefersReducedMotion } from "./useMediaQuery";

export interface SceneQuality {
  reduced: boolean;
  low: boolean;
  dpr: number;
  beans: number;
  steam: number;
  antialias: boolean;
}

/** One place to decide how heavy the 3D scenes are. Phones and touch devices get the light tier. */
export function useSceneQuality(): SceneQuality {
  const narrow = useMediaQuery("(max-width: 767px)");
  const coarse = useMediaQuery("(pointer: coarse)");
  const reduced = usePrefersReducedMotion();
  return useMemo(() => {
    const low = narrow || coarse;
    return {
      reduced,
      low,
      dpr: low ? 1.5 : 2,
      beans: low ? 20 : 54,
      steam: low ? 26 : 64,
      antialias: !low,
    };
  }, [narrow, coarse, reduced]);
}
