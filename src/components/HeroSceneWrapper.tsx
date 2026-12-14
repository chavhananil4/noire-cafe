"use client";

import dynamic from "next/dynamic";
import SceneLoading from "./SceneLoading";

// three.js is large, so it loads only in the browser and after the first paint.
const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

export default function HeroSceneWrapper() {
  return <HeroScene />;
}
