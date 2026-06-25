"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroSceneProps {
  className?: string;
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.4, 1), []);
  const wireGeometry = useMemo(
    () => new THREE.WireframeGeometry(geometry),
    [geometry]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.15;
      meshRef.current.rotation.y = t * 0.2;
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.15;
      wireRef.current.rotation.y = t * 0.2;
      wireRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#f59e0b" wireframe transparent opacity={0.15} />
      </mesh>
      <lineSegments ref={wireRef} geometry={wireGeometry}>
        <lineBasicMaterial color="#fbbf24" transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

export default function HeroScene({ className = "" }: HeroSceneProps) {
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}
