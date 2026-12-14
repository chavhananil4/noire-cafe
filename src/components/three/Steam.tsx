"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { mulberry32 } from "@/lib/math";

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uDpr;
  uniform float uIntensity;
  uniform float uHeight;
  attribute float aSeed;
  attribute vec3 aRand;
  varying float vAlpha;
  void main() {
    float life = fract(uTime * (0.07 + aSeed * 0.05) + aSeed * 7.31);
    vec3 p = position;
    p.y += life * uHeight;
    p.x += aRand.x * 0.22 + sin(uTime * 0.9 + aSeed * 40.0 + life * 5.0) * 0.12 * life + life * life * aRand.z * 0.3;
    p.z += aRand.y * 0.22 + cos(uTime * 0.7 + aSeed * 30.0 + life * 4.0) * 0.1 * life;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = mix(0.35, 1.5, life) * (0.7 + aSeed * 0.6);
    gl_PointSize = size * uDpr * 190.0 / -mv.z;
    vAlpha = smoothstep(0.0, 0.18, life) * (1.0 - smoothstep(0.55, 1.0, life)) * uIntensity;
  }
`;

const FRAGMENT = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(1.0, 0.93, 0.82, a * vAlpha * 0.4);
  }
`;

interface SteamProps {
  count: number;
  height?: number;
  /** 0..1 strength. A number for a fixed value, or a ref that is read every frame. */
  intensity?: number | MutableRefObject<number>;
  /** Freeze the animation clock (reduced motion). */
  frozen?: boolean;
  position?: [number, number, number];
}

export default function Steam({ count, height = 1.8, intensity = 1, frozen = false, position = [0, 0, 0] }: SteamProps) {
  const material = useRef<THREE.ShaderMaterial>(null);

  const { positions, seeds, rands } = useMemo(() => {
    const rand = mulberry32(7);
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const rands = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = Math.sqrt(rand()) * 0.4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      seeds[i] = rand();
      rands[i * 3] = rand() * 2 - 1;
      rands[i * 3 + 1] = rand() * 2 - 1;
      rands[i * 3 + 2] = rand() * 2 - 1;
    }
    return { positions, seeds, rands };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDpr: { value: 1 },
      uIntensity: { value: 0 },
      uHeight: { value: height },
    }),
    [height],
  );

  useFrame((state) => {
    const m = material.current;
    if (!m) return;
    m.uniforms.uTime.value = frozen ? 3.2 : state.clock.elapsedTime;
    m.uniforms.uDpr.value = state.gl.getPixelRatio();
    m.uniforms.uIntensity.value = typeof intensity === "number" ? intensity : intensity.current;
  });

  return (
    <points position={position} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        <bufferAttribute attach="attributes-aRand" args={[rands, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
