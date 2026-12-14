"use client";

import { Canvas } from "@react-three/fiber";
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import SceneLoading from "../SceneLoading";
import { hasWebGL } from "@/lib/webgl";

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[NOIRÉ] 3D scene failed to start, showing the static fallback.", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface SceneFrameProps {
  children: ReactNode;
  fallback: ReactNode;
  label: string;
  camera: { position: [number, number, number]; fov: number };
  dpr: number;
  antialias: boolean;
  /** Pause continuous rendering (prefers-reduced-motion). Ignored when `alwaysRender` is set. */
  reduced: boolean;
  /** Keep rendering while visible even under reduced motion (used for scroll-driven scenes). */
  alwaysRender?: boolean;
  className?: string;
}

/**
 * Shared canvas shell: renders only while on screen, shows a loading state until WebGL is
 * ready, and swaps in a static fallback if WebGL is missing or the scene throws.
 */
export default function SceneFrame({
  children,
  fallback,
  label,
  camera,
  dpr,
  antialias,
  reduced,
  alwaysRender = false,
  className = "",
}: SceneFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [webgl] = useState(() => hasWebGL());

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "160px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frameloop = !visible ? "never" : reduced && !alwaysRender ? "demand" : "always";

  return (
    <div ref={wrapRef} className={`absolute inset-0 ${className}`} role="img" aria-label={label}>
      {webgl ? (
        <SceneBoundary fallback={fallback}>
          <Canvas
            frameloop={frameloop}
            dpr={[1, dpr]}
            camera={{ position: camera.position, fov: camera.fov, near: 0.1, far: 60 }}
            gl={{ antialias, alpha: true, powerPreference: "high-performance" }}
            onCreated={() => setReady(true)}
            style={{ position: "absolute", inset: 0 }}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
          <div
            className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
            aria-hidden={ready}
          >
            <SceneLoading />
          </div>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
