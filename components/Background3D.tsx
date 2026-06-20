"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

// 鼠标轨迹粒子
function MouseTrail({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const ref = useRef<THREE.Points>(null);
  const trailPositions = useRef<THREE.Vector3[]>([]);
  const trailLifetimes = useRef<number[]>([]);

  const MAX_TRAIL = 80;
  const LIFETIME = 60; // 帧数

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(MAX_TRAIL * 3);
    const col = new Float32Array(MAX_TRAIL * 3);
    const palette = [
      new THREE.Color("#f59e0b"),
      new THREE.Color("#10b981"),
      new THREE.Color("#f43f5e"),
    ];
    for (let i = 0; i < MAX_TRAIL; i++) {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = -1000; // 初始在屏幕外
      pos[i * 3 + 2] = 0;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  // 监听鼠标移动,在轨迹中添加点
  useEffect(() => {
    let lastTime = 0;
    const onMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 16) return; // 节流 60fps
      lastTime = now;

      // NDC 转 3D
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      const ndc = new THREE.Vector3(x, y, 0.5);
      ndc.unproject(
        ref.current?.parent?.parent
          ? (ref.current.parent.parent as any).camera || new THREE.PerspectiveCamera()
          : new THREE.PerspectiveCamera()
      );
      // 简化为相机前方距离
      const distance = 8;
      const pos = new THREE.Vector3(x * 4, y * 3, -distance);

      trailPositions.current.push(pos);
      trailLifetimes.current.push(LIFETIME);

      if (trailPositions.current.length > MAX_TRAIL) {
        trailPositions.current.shift();
        trailLifetimes.current.shift();
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    if (!ref.current) return;

    const positionsAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const posArray = positionsAttr.array as Float32Array;
    const colorsAttr = ref.current.geometry.attributes.color as THREE.BufferAttribute;
    const colArray = colorsAttr.array as Float32Array;

    // 更新寿命
    for (let i = trailLifetimes.current.length - 1; i >= 0; i--) {
      trailLifetimes.current[i]--;
    }

    // 清理过期粒子
    while (
      trailLifetimes.current.length > 0 &&
      trailLifetimes.current[0] <= 0
    ) {
      trailPositions.current.shift();
      trailLifetimes.current.shift();
    }

    // 填充到 buffer
    for (let i = 0; i < MAX_TRAIL; i++) {
      if (i < trailPositions.current.length) {
        const p = trailPositions.current[i];
        const life = trailLifetimes.current[i];
        const lifeRatio = life / LIFETIME;

        posArray[i * 3] = p.x;
        posArray[i * 3 + 1] = p.y;
        posArray[i * 3 + 2] = p.z;

        // 颜色亮度基于寿命
        const brightness = lifeRatio;
        const baseColor = i % 3 === 0
          ? [0.96, 0.62, 0.04] // amber
          : i % 3 === 1
          ? [0.06, 0.73, 0.51] // emerald
          : [0.96, 0.25, 0.37]; // rose

        colArray[i * 3] = baseColor[0] * brightness;
        colArray[i * 3 + 1] = baseColor[1] * brightness;
        colArray[i * 3 + 2] = baseColor[2] * brightness;
      } else {
        // 未使用槽位放到屏幕外
        posArray[i * 3 + 1] = -1000;
      }
    }

    positionsAttr.needsUpdate = true;
    colorsAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// 点击爆发粒子
function BurstParticles() {
  const ref = useRef<THREE.Points>(null);
  const bursts = useRef<
    Array<{ position: THREE.Vector3; velocity: THREE.Vector3; lifetime: number; maxLife: number }>
  >([]);

  const MAX_PARTICLES = 200;
  const COUNT = 150;

  const [positions] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3 + 1] = -1000;
    }
    return [pos];
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("button, a, input, textarea, [data-pet-ignore]")) return;

      // 点击位置转 3D
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      const center = new THREE.Vector3(x * 4, y * 3, -2);

      // 生成爆发粒子
      for (let i = 0; i < 30; i++) {
        const angle = Math.random() * Math.PI * 2;
        const elevation = (Math.random() - 0.5) * Math.PI;
        const speed = 0.05 + Math.random() * 0.15;

        const velocity = new THREE.Vector3(
          Math.cos(angle) * Math.cos(elevation) * speed,
          Math.sin(elevation) * speed,
          Math.sin(angle) * Math.cos(elevation) * speed
        );

        bursts.current.push({
          position: center.clone(),
          velocity,
          lifetime: 60,
          maxLife: 60,
        });

        if (bursts.current.length > MAX_PARTICLES) {
          bursts.current.shift();
        }
      }
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  useFrame(() => {
    if (!ref.current) return;

    const positionsAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const posArray = positionsAttr.array as Float32Array;

    // 更新所有爆发粒子
    for (let i = bursts.current.length - 1; i >= 0; i--) {
      const b = bursts.current[i];
      b.position.add(b.velocity);
      b.velocity.multiplyScalar(0.96); // 减速
      b.lifetime--;
      if (b.lifetime <= 0) {
        bursts.current.splice(i, 1);
      }
    }

    // 填充 buffer
    for (let i = 0; i < COUNT; i++) {
      if (i < bursts.current.length) {
        const b = bursts.current[i];
        posArray[i * 3] = b.position.x;
        posArray[i * 3 + 1] = b.position.y;
        posArray[i * 3 + 2] = b.position.z;
      } else {
        posArray[i * 3 + 1] = -1000;
      }
    }

    positionsAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#f59e0b"
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// 鼠标交互粒子系统(排斥/回归)
function InteractiveParticles({
  mouse,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<THREE.Points>(null);
  const { camera } = useThree();

  const count = 1800;
  const [positions, originalPositions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#f59e0b"),
      new THREE.Color("#10b981"),
      new THREE.Color("#f43f5e"),
      new THREE.Color("#84cc16"),
    ];
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 6 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;

      vel[i * 3] = 0;
      vel[i * 3 + 1] = 0;
      vel[i * 3 + 2] = 0;

      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return [pos, orig, vel, colors];
  }, []);

  const mousePos3D = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    if (!ref.current) return;

    // 鼠标 NDC → 3D
    const ndc = new THREE.Vector3(mouse.current.x, mouse.current.y, 0.5);
    ndc.unproject(camera);
    const dir = ndc.sub(camera.position).normalize();
    const distance = 6;
    mousePos3D.current.copy(camera.position).add(dir.multiplyScalar(distance));

    const positionsAttr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const posArray = positionsAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;

      const dx = posArray[ix] - mousePos3D.current.x;
      const dy = posArray[iy] - mousePos3D.current.y;
      const dz = posArray[iz] - mousePos3D.current.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      const influence = Math.max(0, 1 - distSq / 5);

      if (influence > 0) {
        const force = influence * 2.5;
        const dist = Math.sqrt(distSq) + 0.001;
        velocities[ix] += (dx / dist) * force * delta;
        velocities[iy] += (dy / dist) * force * delta;
        velocities[iz] += (dz / dist) * force * delta;
      }

      // 弹性回归
      const restoreStrength = 0.5;
      velocities[ix] += (originalPositions[ix] - posArray[ix]) * restoreStrength * delta;
      velocities[iy] += (originalPositions[iy] - posArray[iy]) * restoreStrength * delta;
      velocities[iz] += (originalPositions[iz] - posArray[iz]) * restoreStrength * delta;

      // 阻尼
      velocities[ix] *= 0.9;
      velocities[iy] *= 0.9;
      velocities[iz] *= 0.9;

      posArray[ix] += velocities[ix];
      posArray[iy] += velocities[iy];
      posArray[iz] += velocities[iz];
    }

    positionsAttr.needsUpdate = true;
    ref.current.rotation.y = state.clock.elapsedTime * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#f59e0b"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// 中央几何体
function CentralShape() {
  const ref = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.15;
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = -state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial color="#f59e0b" wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

// 浮动环
function FloatingRing({
  radius,
  speed,
  color,
}: {
  radius: number;
  speed: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed;
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.01, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.25} />
    </mesh>
  );
}

// 主组件
export default function Background3D() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <InteractiveParticles mouse={mouse} />
        <MouseTrail mouse={mouse} />
        <BurstParticles />
        <CentralShape />
        <FloatingRing radius={3.5} speed={0.3} color="#f59e0b" />
        <FloatingRing radius={4.5} speed={-0.2} color="#10b981" />
        <FloatingRing radius={5.5} speed={0.15} color="#f43f5e" />
      </Canvas>
    </div>
  );
}