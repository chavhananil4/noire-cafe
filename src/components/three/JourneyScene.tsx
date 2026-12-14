"use client";

import { ContactShadows } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import Art from "../Art";
import Beans from "./Beans";
import CupModel, { CUP_BASE_Y, SURFACE_MAX, SURFACE_MIN } from "./CupModel";
import SceneFrame from "./SceneFrame";
import Steam from "./Steam";
import StudioLights from "./StudioLights";
import { useSceneQuality, type SceneQuality } from "@/hooks/useSceneQuality";
import { smoothstep } from "@/lib/math";

const FOV = 32;
const STREAM_TOP = 4.2;

function JourneyFallback() {
  return (
    <div className="absolute inset-x-0 bottom-[10%] top-[22%] mx-auto max-w-sm overflow-hidden rounded-t-full opacity-90">
      <Art name="pour" label="Illustration of coffee being poured into a cup" className="h-full w-full" />
    </div>
  );
}

function JourneyContent({ progress, quality }: { progress: MutableRefObject<number>; quality: SceneQuality }) {
  const cup = useRef<THREE.Group>(null);
  const steamGroup = useRef<THREE.Group>(null);
  const stream = useRef<THREE.Mesh>(null);
  const streamMat = useRef<THREE.MeshStandardMaterial>(null);
  const ripple = useRef<THREE.Mesh>(null);
  const rippleMat = useRef<THREE.MeshBasicMaterial>(null);
  const level = useRef(0);
  const steam = useRef(0);
  const smooth = useRef(0);

  const rig = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.0, 9.6),
        new THREE.Vector3(3.2, 1.7, 7.0),
        new THREE.Vector3(0.5, 3.8, 4.6),
        new THREE.Vector3(3.6, 1.4, 3.5),
        new THREE.Vector3(-3.1, 1.2, 4.3),
        new THREE.Vector3(0, 1.7, 6.6),
      ]),
      look: new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.5, 0),
        new THREE.Vector3(0, 0.45, 0),
        new THREE.Vector3(0, 0.6, 0),
        new THREE.Vector3(0, 0.7, 0),
        new THREE.Vector3(0, 0.75, 0),
        new THREE.Vector3(0, 0.6, 0),
      ]),
      p: new THREE.Vector3(),
      l: new THREE.Vector3(),
    }),
    [],
  );

  useFrame((state, dt) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, progress.current, 8, dt);
    const s = smooth.current;
    const t = quality.reduced ? 0 : state.clock.elapsedTime;

    // Cinematic camera path, pulled back on portrait screens so the cup stays in frame.
    rig.pos.getPoint(s, rig.p);
    rig.look.getPoint(s, rig.l);
    const aspect = state.size.width / state.size.height;
    const k = aspect >= 1 ? 1 : Math.min(2.4, 1 + (1 / aspect - 1) * 0.75);
    state.camera.position.set(
      rig.l.x + (rig.p.x - rig.l.x) * k,
      rig.l.y + (rig.p.y - rig.l.y) * k,
      rig.l.z + (rig.p.z - rig.l.z) * k,
    );
    state.camera.lookAt(rig.l);

    // Pour: the cup fills between 30% and 62% of the scroll.
    level.current = smoothstep(0.3, 0.62, s);
    const pouring = smoothstep(0.27, 0.32, s) * (1 - smoothstep(0.62, 0.67, s));
    const surface = CUP_BASE_Y + SURFACE_MIN + level.current * (SURFACE_MAX - SURFACE_MIN);

    if (stream.current && streamMat.current) {
      const length = STREAM_TOP - surface;
      const width = (0.55 + 0.45 * pouring) * (1 + 0.1 * Math.sin(t * 28));
      stream.current.visible = pouring > 0.01;
      stream.current.position.y = surface + length / 2;
      stream.current.scale.set(width, length, width);
      streamMat.current.opacity = pouring * 0.95;
    }
    if (ripple.current && rippleMat.current) {
      const pulse = (t * 1.6) % 1;
      ripple.current.visible = pouring > 0.01;
      ripple.current.position.y = surface + 0.01;
      ripple.current.scale.setScalar(0.14 + pulse * 0.32);
      rippleMat.current.opacity = pouring * (1 - pulse) * 0.6;
    }

    if (cup.current) cup.current.rotation.y = -0.5 + smoothstep(0.45, 1, s) * Math.PI * 2;
    if (steamGroup.current) steamGroup.current.position.y = surface;
    steam.current = smoothstep(0.42, 0.62, s);
  });

  return (
    <>
      <fog attach="fog" args={["#170d08", 12, 26]} />
      <StudioLights />
      <group ref={cup} position={[0, 0, 0]} rotation-y={-0.5}>
        <CupModel levelRef={level} />
        <group ref={steamGroup}>
          <Steam count={quality.steam} height={2} intensity={steam} frozen={quality.reduced} />
        </group>
      </group>
      <Beans count={quality.beans} progressRef={progress} frozen={quality.reduced} />

      {/* Falling coffee: a unit-radius cylinder scaled each frame to reach the rising surface. */}
      <mesh ref={stream} visible={false}>
        <cylinderGeometry args={[0.045, 0.045, 1, 20, 1, true]} />
        <meshStandardMaterial ref={streamMat} color="#4a2410" roughness={0.12} metalness={0.2} emissive="#2a1206" transparent opacity={0} />
      </mesh>
      <mesh ref={ripple} rotation-x={-Math.PI / 2} visible={false}>
        <ringGeometry args={[0.8, 1, 48]} />
        <meshBasicMaterial ref={rippleMat} color="#e2b276" transparent opacity={0} depthWrite={false} />
      </mesh>

      <ContactShadows position={[0, -0.01, 0]} opacity={0.55} scale={10} blur={2.6} far={3} resolution={256} frames={1} color="#000000" />
    </>
  );
}

export default function JourneyScene({ progress }: { progress: MutableRefObject<number> }) {
  const quality = useSceneQuality();
  return (
    <SceneFrame
      label="Scroll-controlled 3D scene: coffee beans swirl, coffee pours into a cup, steam rises and the cup turns"
      camera={{ position: [0, 1, 9.6], fov: FOV }}
      dpr={quality.dpr}
      antialias={quality.antialias}
      reduced={quality.reduced}
      alwaysRender
      fallback={<JourneyFallback />}
    >
      <JourneyContent progress={progress} quality={quality} />
    </SceneFrame>
  );
}
