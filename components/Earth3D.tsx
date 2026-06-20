"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";

// 经纬度 → 3D 坐标
function latLngToVector3(
  lat: number,
  lng: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// 城市数据(基于真实服务过的客户)
const CITIES = [
  { name: "上海", lat: 31.23, lng: 121.47, primary: true, projects: ["驾驶舱", "展厅大屏"] },
  { name: "北京", lat: 39.9, lng: 116.4, projects: ["HR数据中心"] },
  { name: "深圳", lat: 22.55, lng: 114.05, projects: ["管理看板"] },
  { name: "杭州", lat: 30.27, lng: 120.15, projects: ["Vibe Coding"] },
  { name: "成都", lat: 30.67, lng: 104.07, projects: ["客户交付"] },
];

// 地球本体
function Earth() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  // 经纬线
  const { meridians, parallels } = useMemo(() => {
    const radius = 2;
    const meridiansArr: THREE.Vector3[][] = [];
    const parallelsArr: THREE.Vector3[][] = [];

    // 经线(每 30° 一条)
    for (let lng = 0; lng < 360; lng += 30) {
      const points: THREE.Vector3[] = [];
      for (let lat = -85; lat <= 85; lat += 5) {
        points.push(latLngToVector3(lat, lng, radius));
      }
      meridiansArr.push(points);
    }

    // 纬线(每 30° 一条)
    for (let lat = -60; lat <= 60; lat += 30) {
      const points: THREE.Vector3[] = [];
      for (let lng = 0; lng <= 360; lng += 5) {
        points.push(latLngToVector3(lat, lng, radius));
      }
      parallelsArr.push(points);
    }

    return { meridians: meridiansArr, parallels: parallelsArr };
  }, []);

  return (
    <group ref={ref}>
      {/* 地球主体(深色半透明) */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          color="#1c1917"
          transparent
          opacity={0.85}
          roughness={0.7}
        />
      </mesh>

      {/* 经线 */}
      {meridians.map((points, i) => (
        <Line
          key={`meridian-${i}`}
          points={points}
          color="#f59e0b"
          opacity={0.2}
          lineWidth={1}
        />
      ))}

      {/* 纬线 */}
      {parallels.map((points, i) => (
        <Line
          key={`parallel-${i}`}
          points={points}
          color="#f59e0b"
          opacity={0.2}
          lineWidth={1}
        />
      ))}

      {/* 城市标记 */}
      {CITIES.map((city) => (
        <CityMarker key={city.name} city={city} />
      ))}

      {/* 飞线 */}
      {CITIES.slice(0, 5).map((city, i) => {
        const next = CITIES[(i + 1) % 5];
        return (
          <ArcLine
            key={`arc-${city.name}-${next.name}`}
            from={latLngToVector3(city.lat, city.lng, 2)}
            to={latLngToVector3(next.lat, next.lng, 2)}
          />
        );
      })}
    </group>
  );
}

// 折线组件 - 使用 primitive 避免与 SVG <line> 冲突
function Line({
  points,
  color,
  opacity = 1,
  lineWidth = 1,
}: {
  points: THREE.Vector3[];
  color: string;
  opacity?: number;
  lineWidth?: number;
}) {
  const lineObject = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
    });
    return new THREE.Line(geometry, material);
  }, [points, color, opacity]);

  return <primitive object={lineObject} />;
}

// 城市标记(发光点 + 光晕)
function CityMarker({
  city,
}: {
  city: (typeof CITIES)[number];
}) {
  const ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const position = useMemo(
    () => latLngToVector3(city.lat, city.lng, 2),
    [city.lat, city.lng]
  );

  useFrame((state) => {
    if (ringRef.current) {
      const t = state.clock.elapsedTime;
      const scale = 1 + Math.sin(t * 2) * 0.3;
      ringRef.current.scale.set(scale, scale, scale);
      ringRef.current.lookAt(0, 0, 0);
    }
  });

  const color = city.primary ? "#f59e0b" : "#10b981";

  return (
    <group position={position}>
      {/* 中心点 */}
      <mesh
        ref={ref}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* 光晕环 */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.06, 0.08, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={hovered ? 0.8 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 主城市的更大光晕 */}
      {city.primary && (
        <mesh>
          <ringGeometry args={[0.1, 0.12, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

// 飞线(贝塞尔弧线 + 动画)
function ArcLine({
  from,
  to,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
}) {
  const headRef = useRef<THREE.Mesh>(null);

  const { curve, points } = useMemo(() => {
    const mid = from.clone().add(to).multiplyScalar(0.5);
    const distance = from.distanceTo(to);
    mid.normalize().multiplyScalar(2 + distance * 0.5);

    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    const points = curve.getPoints(80);
    return { curve, points };
  }, [from, to]);

  // 使用 primitive 避免与 SVG <line> 冲突
  const lineObject = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: "#f43f5e",
      transparent: true,
      opacity: 0.4,
    });
    return new THREE.Line(geometry, material);
  }, [points]);

  useFrame((state) => {
    if (headRef.current) {
      const t = (state.clock.elapsedTime * 0.3) % 1;
      const pos = curve.getPoint(t);
      headRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      <primitive object={lineObject} />
      {/* 飞行的点 */}
      <mesh ref={headRef}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#f43f5e" />
      </mesh>
    </group>
  );
}

// 星空背景
function Stars() {
  const [positions] = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 15 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return [pos];
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#a8a29e"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// 主组件
export default function Earth3D() {
  return (
    <Canvas
      camera={{ position: [0, 1, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#f59e0b" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#10b981" />

      <Stars />
      <Earth />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={4}
        maxDistance={10}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}