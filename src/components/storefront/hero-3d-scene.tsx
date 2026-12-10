"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, RoundedBox, Sparkles } from "@react-three/drei";
import type * as THREE from "three";

function ProductComposition() {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 4.5;
  const scale = isCompact ? 0.78 : 1;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const smooth = 1 - Math.exp(-5 * dt);

    // Only apply pointer parallax on desktop fine pointers to avoid mobile touch jitter
    const hasFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches;

    const targetX = hasFinePointer ? (state.pointer.y * Math.PI) / 18 : 0;
    const targetY = hasFinePointer ? (state.pointer.x * Math.PI) / 12 : 0;

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * smooth;
    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * smooth;
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]} scale={scale}>
      {/* 1. Centerpiece: Flagship Electric-Blue Wireless Earbuds Pod */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
        <group position={[0.1, 0.12, 0.4]} rotation={[0.22, -0.45, 0.08]}>
          <RoundedBox args={[1.65, 0.92, 0.88]} radius={0.32} smoothness={6}>
            <meshPhysicalMaterial
              color="#2563eb"
              roughness={0.22}
              metalness={0.18}
              clearcoat={0.9}
              clearcoatRoughness={0.12}
            />
          </RoundedBox>
          <RoundedBox
            args={[1.62, 0.52, 0.84]}
            radius={0.28}
            smoothness={6}
            position={[0, 0.72, -0.32]}
            rotation={[-0.78, 0, 0]}
          >
            <meshPhysicalMaterial
              color="#3b82f6"
              roughness={0.2}
              metalness={0.15}
              clearcoat={0.95}
              clearcoatRoughness={0.1}
            />
          </RoundedBox>
          <mesh position={[-0.36, 0.46, 0.08]}>
            <cylinderGeometry args={[0.22, 0.24, 0.34, 24]} />
            <meshPhysicalMaterial
              color="#60a5fa"
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0.36, 0.46, 0.08]}>
            <cylinderGeometry args={[0.22, 0.24, 0.34, 24]} />
            <meshPhysicalMaterial
              color="#60a5fa"
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0.1, 0.45]}>
            <sphereGeometry args={[0.035, 16, 16]} />
            <meshBasicMaterial color="#93c5fd" />
          </mesh>
        </group>
      </Float>

      {/* 2. Floating ProMax Titanium Smartphone */}
      <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.3}>
        <group position={[-1.4, 0.3, -0.35]} rotation={[0.15, 0.42, -0.14]}>
          <RoundedBox args={[0.92, 1.85, 0.1]} radius={0.12} smoothness={4}>
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.85}
              roughness={0.2}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.84, 1.75, 0.02]}
            radius={0.09}
            smoothness={4}
            position={[0, 0, 0.05]}
          >
            <meshStandardMaterial
              color="#0f172a"
              emissive="#1d4ed8"
              emissiveIntensity={0.45}
              roughness={0.1}
            />
          </RoundedBox>
          <mesh position={[0.2, 0.62, -0.06]}>
            <torusGeometry args={[0.11, 0.025, 16, 32]} />
            <meshStandardMaterial color="#ff8a00" metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      </Float>

      {/* 3. Floating Smartwatch Chrono */}
      <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.35}>
        <group position={[1.55, -0.25, -0.1]} rotation={[-0.2, -0.5, 0.18]}>
          <RoundedBox args={[0.68, 0.82, 0.16]} radius={0.18} smoothness={4}>
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.8}
              roughness={0.22}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.56, 0.68, 0.03]}
            radius={0.14}
            smoothness={4}
            position={[0, 0, 0.08]}
          >
            <meshStandardMaterial
              color="#111827"
              emissive="#ff8a00"
              emissiveIntensity={0.55}
            />
          </RoundedBox>
          <RoundedBox
            args={[0.38, 1.45, 0.07]}
            radius={0.03}
            position={[0, 0, -0.02]}
          >
            <meshStandardMaterial color="#334155" roughness={0.6} />
          </RoundedBox>
        </group>
      </Float>

      <Sparkles
        count={32}
        scale={[5.5, 3, 2.5]}
        size={1.4}
        speed={0.2}
        opacity={0.35}
        color="#93c5fd"
      />
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 5.0], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color="#3b82f6" />
      <pointLight position={[3, 2, -2]} intensity={0.9} color="#ff8a00" />
      <Environment preset="city" />
      <ProductComposition />
    </Canvas>
  );
}
