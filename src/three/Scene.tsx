import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { Rig, World } from "./World";

export default function Scene() {
  const [frameloop, setFrameloop] = useState<"always" | "demand">(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "demand" : "always",
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onVis = () => setFrameloop(document.hidden || mq.matches ? "demand" : "always");
    document.addEventListener("visibilitychange", onVis);
    mq.addEventListener?.("change", onVis);
    return () => { document.removeEventListener("visibilitychange", onVis); mq.removeEventListener?.("change", onVis); };
  }, []);
  const mobile = typeof window !== "undefined" && window.innerWidth < 900;
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.15] : [1, 1.5]}
        frameloop={frameloop}
        camera={{ position: [0, 0, 9], fov: 50, near: 0.1, far: 200 }}
        gl={{ antialias: !mobile, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 16, 78]} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 6, 8]} intensity={1.2} color="#fff3d1" />
        <Suspense fallback={null}>
          <Environment resolution={256} frames={1}>
            <color attach="background" args={["#050505"]} />
            <Lightformer form="rect" intensity={4} color="#ffd978" position={[0, 6, 6]} scale={[14, 4, 1]} />
            <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[-8, 1, 2]} scale={[2, 10, 1]} />
            <Lightformer form="rect" intensity={3} color="#f5c542" position={[8, -1, 3]} scale={[2, 10, 1]} />
            <Lightformer form="ring" intensity={3} color="#fff1b8" position={[0, 0, -8]} scale={10} />
            <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, -6, 0]} scale={[16, 2, 1]} />
          </Environment>
          <World />
        </Suspense>
        <Rig />
      </Canvas>
      {/* vignette + readability veil */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.55),transparent_45%,rgba(5,5,5,0.65)),radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,5,0.75)_100%)] lg:bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,5,5,0.75)_100%)]" />
    </div>
  );
}
