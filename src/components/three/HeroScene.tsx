"use client";

import { ContactShadows } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import Art from "../Art";
import Beans from "./Beans";
import CupModel, { CUP_BASE_Y, surfaceY } from "./CupModel";
import SceneFrame from "./SceneFrame";
import Steam from "./Steam";
import StudioLights from "./StudioLights";
import { useSceneQuality, type SceneQuality } from "@/hooks/useSceneQuality";
import { useWindowPointer } from "@/hooks/useWindowPointer";

const BASE_DISTANCE = 7.4;
const FOV = 30;
const FIT_WIDTH = 4.6; // world units that must always fit horizontally

function HeroFallback() {
  return (
    <div className="absolute inset-x-0 bottom-[12%] top-[34%] mx-auto max-w-sm overflow-hidden rounded-t-full opacity-90">
      <Art name="espresso" label="Illustration of an espresso cup with steam" className="h-full w-full" />
    </div>
  );
}

function HeroContent({ quality }: { quality: SceneQuality }) {
  const cup = useRef<THREE.Group>(null);
  const beans = useRef<THREE.Group>(null);
  const pointer = useWindowPointer(!quality.low && !quality.reduced);
  const steamY = CUP_BASE_Y + surfaceY(0.86);

  useFrame((state, dt) => {
    // Keep the whole cup in frame on tall, narrow screens by backing the camera away.
    const aspect = state.size.width / state.size.height;
    const fitDistance = FIT_WIDTH / 2 / (Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * aspect);
    const distance = Math.max(BASE_DISTANCE, fitDistance);
    state.camera.position.set(0, 1.5 * (distance / BASE_DISTANCE), distance);
    state.camera.lookAt(0, 0, 0);

    const t = quality.reduced ? 0 : state.clock.elapsedTime;
    const px = pointer.current.x;
    const py = pointer.current.y;

    if (cup.current) {
      const targetY = -0.55 + px * 0.5 + Math.sin(t * 0.4) * 0.14;
      cup.current.rotation.y = THREE.MathUtils.damp(cup.current.rotation.y, targetY, 3, dt);
      cup.current.rotation.x = THREE.MathUtils.damp(cup.current.rotation.x, -py * 0.1, 3, dt);
      cup.current.position.y = -1.15 + Math.sin(t * 0.8) * 0.05;
    }
    if (beans.current) {
      beans.current.rotation.y = THREE.MathUtils.damp(beans.current.rotation.y, -px * 0.18, 2, dt);
      beans.current.position.x = THREE.MathUtils.damp(beans.current.position.x, -px * 0.35, 2, dt);
      beans.current.position.y = THREE.MathUtils.damp(beans.current.position.y, -py * 0.2, 2, dt);
    }
  });

  return (
    <>
      <fog attach="fog" args={["#170d08", 10, 22]} />
      <StudioLights />
      <group ref={cup} position={[0, -1.15, 0]}>
        <CupModel fixedLevel={0.86} />
        <Steam count={quality.steam} height={1.9} frozen={quality.reduced} position={[0, steamY, 0]} />
      </group>
      <group ref={beans}>
        <Beans count={quality.beans} frozen={quality.reduced} />
      </group>
      <ContactShadows position={[0, -1.16, 0]} opacity={0.55} scale={9} blur={2.6} far={3} resolution={256} frames={1} color="#000000" />
    </>
  );
}

export default function HeroScene() {
  const quality = useSceneQuality();
  return (
    <SceneFrame
      label="A three-dimensional espresso cup with rising steam and floating coffee beans"
      camera={{ position: [0, 1.5, BASE_DISTANCE], fov: FOV }}
      dpr={quality.dpr}
      antialias={quality.antialias}
      reduced={quality.reduced}
      fallback={<HeroFallback />}
    >
      <HeroContent quality={quality} />
    </SceneFrame>
  );
}
