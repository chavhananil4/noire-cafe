"use client";

import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { lerp, mulberry32, smoothstep } from "@/lib/math";

function makeBeanGeometry() {
  const geo = new THREE.SphereGeometry(0.5, 24, 16);
  geo.scale(1, 0.66, 0.5);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (z > 0) {
      const centre = 0.05 * Math.sin(x * 5.5);
      const along = Math.max(0, 1 - Math.pow(x / 0.5, 4));
      pos.setZ(i, z - 0.075 * along * Math.exp(-((y - centre) ** 2) / (2 * 0.045 * 0.045)));
    }
  }
  geo.computeVertexNormals();
  return geo;
}

interface BeansProps {
  count: number;
  /** Scroll progress 0..1. When provided the beans swirl in, then are drawn into the cup. */
  progressRef?: MutableRefObject<number>;
  frozen?: boolean;
}

export default function Beans({ count, progressRef, frozen = false }: BeansProps) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => makeBeanGeometry(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const beans = useMemo(() => {
    const rand = mulberry32(2026);
    return Array.from({ length: count }, () => {
      let x = 0, y = 0, z = 0;
      for (let tries = 0; tries < 20; tries++) {
        x = (rand() * 2 - 1) * 5.2;
        y = rand() * 5.2 - 1.6;
        z = rand() * 6 - 3.4;
        const nearCup = Math.abs(x) < 1.7 && y < 2.2 && z > -1.4;
        if (!nearCup) break;
      }
      return {
        x, y, z,
        radius: Math.hypot(x, z),
        angle: Math.atan2(z, x),
        scale: 0.16 + rand() * 0.2,
        speed: 0.3 + rand() * 0.7,
        phase: rand() * Math.PI * 2,
        spin: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(1.2),
        tilt: new THREE.Vector3(rand() * 6, rand() * 6, rand() * 6),
      };
    });
  }, [count]);

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const rand = mulberry32(99);
    const dark = new THREE.Color("#2b160c");
    const light = new THREE.Color("#5c3420");
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      c.copy(dark).lerp(light, rand());
      m.setColorAt(i, c);
    }
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [count]);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = frozen ? 2 : state.clock.elapsedTime;
    const p = progressRef ? progressRef.current : 0;
    const gather = progressRef ? smoothstep(0.12, 0.42, p) : 0;
    const fade = progressRef ? 1 - smoothstep(0.34, 0.5, p) : 1;

    for (let i = 0; i < count; i++) {
      const b = beans[i];
      let x = b.x, y = b.y, z = b.z;
      if (progressRef) {
        const ang = b.angle + t * 0.22 * b.speed + p * 3.2;
        const r = b.radius * (1 - 0.78 * gather) + 0.5;
        x = Math.cos(ang) * r;
        z = Math.sin(ang) * r;
        y = lerp(b.y, 1.3, gather);
      }
      y += Math.sin(t * b.speed + b.phase) * 0.18;
      dummy.position.set(x, y, z);
      dummy.rotation.set(b.tilt.x + t * b.spin.x, b.tilt.y + t * b.spin.y, b.tilt.z + t * b.spin.z);
      dummy.scale.setScalar(b.scale * fade);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <primitive object={geometry} attach="geometry" />
      <meshStandardMaterial color="#ffffff" roughness={0.42} metalness={0.05} emissive="#1c0d06" />
    </instancedMesh>
  );
}
