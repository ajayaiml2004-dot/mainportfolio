import { useEffect, useMemo, useRef } from "react";
import type { ComponentRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

type OrbSceneProps = {
  reducedMotion: boolean;
};

type DistortMaterial = ComponentRef<typeof MeshDistortMaterial>;

const isSmallScreen = () =>
  typeof window !== "undefined" && window.innerWidth < 768;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/** Tracks the mouse across the whole window (canvas itself is pointer-events-none). */
function useWindowPointer() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return pointer;
}

function Particles({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.1 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!reducedMotion && points.current) {
      points.current.rotation.y += delta * 0.025;
    }
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#EAE6DE"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.42}
        depthWrite={false}
      />
    </points>
  );
}

function Orb({ reducedMotion }: OrbSceneProps) {
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const solidMaterial = useRef<DistortMaterial>(null);
  const wireMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const pointer = useWindowPointer();
  const progress = useRef(0);

  const detail = useMemo(() => (isSmallScreen() ? 4 : 9), []);

  useFrame((_, delta) => {
    const tiltGroup = tilt.current;
    const spinGroup = spin.current;

    if (tiltGroup) {
      if (reducedMotion) {
        tiltGroup.rotation.set(0.12, -0.35, 0);
      } else {
        const k = 1 - Math.exp(-delta * 2.5);
        tiltGroup.rotation.x = THREE.MathUtils.lerp(
          tiltGroup.rotation.x,
          pointer.current.y * 0.26,
          k,
        );
        tiltGroup.rotation.y = THREE.MathUtils.lerp(
          tiltGroup.rotation.y,
          pointer.current.x * 0.36,
          k,
        );
      }
    }

    if (reducedMotion) {
      if (solidMaterial.current) solidMaterial.current.opacity = 1;
      if (wireMaterial.current) wireMaterial.current.opacity = 0.24;
      if (spinGroup) spinGroup.scale.setScalar(1);
      return;
    }

    if (spinGroup) {
      spinGroup.rotation.y += delta * 0.12;
      spinGroup.rotation.x += delta * 0.04;
    }

    if (progress.current < 1) {
      progress.current = Math.min(1, progress.current + delta / 1.8);
      const p = easeOutCubic(progress.current);
      if (solidMaterial.current) solidMaterial.current.opacity = p;
      if (wireMaterial.current) wireMaterial.current.opacity = 0.8 * (1 - p * 0.7);
      if (spinGroup) spinGroup.scale.setScalar(0.86 + 0.14 * p);
    }
  });

  return (
    <group ref={tilt}>
      <group ref={spin} rotation={[0.18, 0.5, 0]} scale={reducedMotion ? 1 : 0.86}>
        <mesh>
          <icosahedronGeometry args={[1.32, detail]} />
          <MeshDistortMaterial
            ref={solidMaterial}
            color="#5d57ad"
            roughness={0.3}
            metalness={0.25}
            emissive="#3b3585"
            emissiveIntensity={0.45}
            distort={reducedMotion ? 0 : 0.34}
            speed={reducedMotion ? 0 : 1.15}
            transparent
            opacity={reducedMotion ? 1 : 0}
          />
        </mesh>
        <mesh scale={1.05}>
          <icosahedronGeometry args={[1.32, 3]} />
          <meshBasicMaterial
            ref={wireMaterial}
            color="#9B8CFF"
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function OrbScene({ reducedMotion }: OrbSceneProps) {
  const particleCount = useMemo(() => (isSmallScreen() ? 90 : 260), []);

  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.1], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={<div className="h-full w-full" />}
    >
      <ambientLight intensity={0.35} color="#9B8CFF" />
      <directionalLight position={[-4, 3, 4]} intensity={2.4} color="#9B8CFF" />
      <directionalLight position={[3, -2, -4]} intensity={2.2} color="#E6B980" />
      <pointLight position={[0, 2.5, 2]} intensity={0.6} color="#EAE6DE" />
      <Orb reducedMotion={reducedMotion} />
      <Particles count={particleCount} reducedMotion={reducedMotion} />
    </Canvas>
  );
}
