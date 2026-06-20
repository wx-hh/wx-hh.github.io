"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// 螺旋粒子(数据流)
function SpiralParticles() {
  const ref = useRef<THREE.Points>(null);
  const trailsRef = useRef<THREE.LineSegments>(null);

  const { positions, history } = useMemo(() => {
    const count = 600;
    const pos = new Float32Array(count * 3);
    const hist: THREE.Vector3[][] = [];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 8;
      const radius = 2 + Math.random() * 0.5;
      const y = (i / count - 0.5) * 4;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      hist.push([new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])]);
    }

    return { positions: pos, history: hist };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const posArray = (ref.current.geometry.attributes.position as THREE.BufferAttribute)
      .array as Float32Array;

    for (let i = 0; i < posArray.length / 3; i++) {
      const idx = i * 3;
      const baseAngle = (i / (posArray.length / 3)) * Math.PI * 8;
      const angle = baseAngle + t * 0.5;
      const radius = 2 + Math.sin(t + i * 0.01) * 0.3;
      let y = posArray[idx + 1] + 0.01;
      if (y > 2) y = -2;
      posArray[idx] = Math.cos(angle) * radius;
      posArray[idx + 1] = y;
      posArray[idx + 2] = Math.sin(angle) * radius;
    }

    (ref.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    ref.current.rotation.y = t * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#f59e0b"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// 中心多面体
function CoreShape() {
  const ref = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.x = t * 0.3;
      ref.current.rotation.y = t * 0.4;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.5;
      innerRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={ref}>
      {/* 外层八面体 */}
      <mesh>
        <octahedronGeometry args={[1.2, 0]} />
        <meshBasicMaterial color="#f59e0b" wireframe transparent opacity={0.6} />
      </mesh>
      {/* 内层四面体 */}
      <mesh ref={innerRef}>
        <tetrahedronGeometry args={[0.7, 0]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.5} />
      </mesh>
      {/* 中心实心球 */}
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#f43f5e" />
      </mesh>
    </group>
  );
}

// 数据环(2 个对转的环)
function DataRing({
  radius,
  thickness,
  color,
  speed,
  axis = "y",
}: {
  radius: number;
  thickness: number;
  color: string;
  speed: number;
  axis?: "x" | "y" | "z";
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation[axis] = state.clock.elapsedTime * speed;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, thickness, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} />
    </mesh>
  );
}

// 二进制数字流(3D 版本)
function BinaryStream() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 200;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = Math.random() * 4 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const posArray = (ref.current.geometry.attributes.position as THREE.BufferAttribute)
      .array as Float32Array;

    for (let i = 0; i < posArray.length / 3; i++) {
      const idx = i * 3 + 1; // y 轴
      posArray[idx] -= 0.02;
      if (posArray[idx] < -2) posArray[idx] = 2;
    }

    (ref.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#10b981"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />

        <CoreShape />
        <DataRing radius={2} thickness={0.005} color="#f59e0b" speed={0.5} axis="y" />
        <DataRing radius={2} thickness={0.005} color="#10b981" speed={-0.4} axis="x" />
        <DataRing radius={2.3} thickness={0.005} color="#f43f5e" speed={0.3} axis="z" />
        <SpiralParticles />
        <BinaryStream />
      </Canvas>
    </div>
  );
}