"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

/* Cup profile as (radius, height) pairs, bottom centre → outside → rim → inside → floor.
   Ordering matters: LatheGeometry derives outward-facing normals from the direction of travel. */
const CUP_PROFILE = [
  [0.001, 0], [0.28, 0], [0.36, 0.02], [0.4, 0.07], [0.46, 0.16], [0.56, 0.4], [0.66, 0.7], [0.74, 0.95],
  [0.765, 0.99], [0.755, 1.012], [0.735, 1.012], [0.725, 0.99],
  [0.7, 0.96], [0.62, 0.7], [0.52, 0.4], [0.43, 0.2], [0.38, 0.12], [0.3, 0.095], [0.15, 0.085], [0.001, 0.08],
].map(([x, y]) => new THREE.Vector2(x, y));

const SAUCER_PROFILE = [
  [0.001, 0], [0.7, 0], [1.05, 0.05], [1.25, 0.13], [1.285, 0.15], [1.25, 0.158], [1.05, 0.1], [0.62, 0.056], [0.001, 0.05],
].map(([x, y]) => new THREE.Vector2(x, y));

/* Inner wall radius by height, used to size the coffee surface so it never pokes through the cup. */
const INNER: Array<[number, number]> = [[0.08, 0.001], [0.12, 0.38], [0.2, 0.43], [0.4, 0.52], [0.7, 0.62], [0.96, 0.7]];

export function innerRadiusAt(y: number) {
  if (y <= INNER[0][0]) return INNER[0][1];
  for (let i = 1; i < INNER.length; i++) {
    const [y1, r1] = INNER[i];
    if (y <= y1) {
      const [y0, r0] = INNER[i - 1];
      return r0 + ((y - y0) / (y1 - y0)) * (r1 - r0) - 0.012;
    }
  }
  return INNER[INNER.length - 1][1] - 0.012;
}

export const CUP_BASE_Y = 0.06; // cup sits in the saucer well
export const SURFACE_MIN = 0.1;
export const SURFACE_MAX = 0.88;

export function surfaceY(level: number) {
  return SURFACE_MIN + level * (SURFACE_MAX - SURFACE_MIN);
}

function makeCremaTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
  grad.addColorStop(0, "#6b3b1c");
  grad.addColorStop(0.55, "#4a2410");
  grad.addColorStop(0.92, "#2e1609");
  grad.addColorStop(1, "#1b0c05");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "rgba(226, 178, 118, 0.2)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (const offset of [0, Math.PI]) {
    ctx.beginPath();
    for (let t = 0.4; t < 15; t += 0.1) {
      const r = t * 6.4;
      const x = 128 + Math.cos(t + offset) * r;
      const y = 128 + Math.sin(t + offset) * r;
      if (t === 0.4) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface CupModelProps {
  /** Live fill level 0..1. When omitted the cup shows `fixedLevel`. */
  levelRef?: MutableRefObject<number>;
  fixedLevel?: number;
}

export default function CupModel({ levelRef, fixedLevel = 0.86 }: CupModelProps) {
  const coffee = useRef<THREE.Mesh>(null);
  const cupGeo = useMemo(() => new THREE.LatheGeometry(CUP_PROFILE, 96), []);
  const saucerGeo = useMemo(() => new THREE.LatheGeometry(SAUCER_PROFILE, 96), []);
  const handleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.66, 0.84, 0),
      new THREE.Vector3(0.88, 0.82, 0),
      new THREE.Vector3(0.98, 0.6, 0),
      new THREE.Vector3(0.84, 0.36, 0),
      new THREE.Vector3(0.5, 0.29, 0),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.05, 14, false);
  }, []);
  const crema = useMemo(() => makeCremaTexture(), []);

  useFrame(() => {
    const mesh = coffee.current;
    if (!mesh) return;
    const level = levelRef ? levelRef.current : fixedLevel;
    const y = surfaceY(level);
    const r = innerRadiusAt(y);
    mesh.position.y = y;
    mesh.scale.set(r, r, 1);
    mesh.visible = level > 0.002;
  });

  return (
    <group>
      <mesh geometry={saucerGeo}>
        <meshPhysicalMaterial color="#f4ecdd" roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <group position={[0, CUP_BASE_Y, 0]}>
        <mesh geometry={cupGeo}>
          <meshPhysicalMaterial color="#f4ecdd" roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh geometry={handleGeo}>
          <meshPhysicalMaterial color="#f4ecdd" roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh ref={coffee} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[1, 64]} />
          <meshPhysicalMaterial map={crema} color={crema ? "#ffffff" : "#3a1d0c"} roughness={0.1} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
      </group>
    </group>
  );
}
