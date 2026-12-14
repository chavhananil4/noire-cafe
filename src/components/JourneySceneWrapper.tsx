"use client";

import dynamic from "next/dynamic";
import type { MutableRefObject } from "react";
import SceneLoading from "./SceneLoading";

const JourneyScene = dynamic(() => import("./three/JourneyScene"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

export default function JourneySceneWrapper({ progress }: { progress: MutableRefObject<number> }) {
  return <JourneyScene progress={progress} />;
}
