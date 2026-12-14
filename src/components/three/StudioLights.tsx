"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Warm studio lighting. The Environment is built from in-scene light panels, so nothing is downloaded. */
export default function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.22} color="#ffe6c4" />
      <directionalLight position={[3.5, 5, 4]} intensity={2.2} color="#ffd9a3" />
      <directionalLight position={[-4.5, 2.5, -3]} intensity={3} color="#ffb061" />
      <pointLight position={[0, 2.6, 3]} intensity={26} distance={10} color="#ffe4c0" />
      <Environment resolution={128} frames={1} environmentIntensity={0.9}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -4]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#ffcf91" position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffe2b8" position={[5, 1.5, 2]} rotation-y={-Math.PI / 2} scale={[5, 2, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffe2b8" position={[0, 3, 3]} scale={2} />
      </Environment>
    </>
  );
}
