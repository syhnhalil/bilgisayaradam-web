"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { seededRandom } from "@/lib/utils";

const PARTICLE_COUNT = 2200;

type Pointer = { x: number; y: number };

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  attribute float aScale;
  attribute float aMix;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float wave = sin(uTime * 0.6 + p.x * 0.9 + p.y * 0.6) * 0.12;
    p += normalize(p) * wave;

    // İmlece doğru hafif çekim
    vec3 pointer = vec3(uPointer * 2.6, 0.0);
    float d = distance(p.xy, pointer.xy);
    p.xy += (pointer.xy - p.xy) * smoothstep(1.6, 0.0, d) * 0.18;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * 26.0 * uPixelRatio / -mv.z;

    vMix = aMix;
    vAlpha = smoothstep(-9.0, -2.5, mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float strength = smoothstep(0.5, 0.0, d);
    vec3 cyan = vec3(0.0, 0.898, 1.0);
    vec3 violet = vec3(0.486, 0.227, 0.929);
    vec3 color = mix(cyan, violet, vMix);
    gl_FragColor = vec4(color, strength * strength * vAlpha * 0.9);
  }
`;

function ParticleField({ pointer }: { pointer: React.RefObject<Pointer> }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, mixes } = useMemo(() => {
    const rand = seededRandom(20261213);
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const scales = new Float32Array(PARTICLE_COUNT);
    const mixes = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Galaksi benzeri: çekirdek küre + dış halka
      const ring = rand() > 0.42;
      const theta = rand() * Math.PI * 2;
      let x: number, y: number, z: number;
      if (ring) {
        const r = 2.6 + rand() * 1.8;
        x = Math.cos(theta) * r;
        z = Math.sin(theta) * r;
        y = (rand() - 0.5) * 0.5 * (r - 2.2);
      } else {
        const phi = Math.acos(2 * rand() - 1);
        const r = 1.35 + rand() * 0.25;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
      }
      positions.set([x, y, z], i * 3);
      scales[i] = 0.4 + rand() * 1.4;
      mixes[i] = ring ? 0.35 + rand() * 0.65 : rand() * 0.4;
    }
    return { positions, scales, mixes };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    const group = groupRef.current;
    if (!mat || !group) return;
    const p = pointer.current;
    mat.uniforms.uTime.value += delta;
    mat.uniforms.uPixelRatio.value = state.viewport.dpr;
    (mat.uniforms.uPointer.value as THREE.Vector2).lerp(new THREE.Vector2(p.x, p.y), 0.06);
    group.rotation.y += delta * 0.05;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.35 + p.y * 0.25, 0.04);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, -p.x * 0.15, 0.04);
  });

  return (
    <group ref={groupRef} rotation={[0.35, 0, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
          <bufferAttribute attach="attributes-aMix" args={[mixes, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function CoreGeometry({ pointer }: { pointer: React.RefObject<Pointer> }) {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const p = pointer.current;
    if (outer.current) {
      outer.current.rotation.x += delta * 0.12;
      outer.current.rotation.y += delta * 0.16;
      outer.current.position.x = THREE.MathUtils.lerp(outer.current.position.x, p.x * 0.25, 0.05);
      outer.current.position.y = THREE.MathUtils.lerp(outer.current.position.y, p.y * 0.2, 0.05);
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.22;
      inner.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh ref={inner}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Görünür alanın dışındayken render döngüsünü durdur (CPU/GPU tasarrufu)
    const el = wrapperRef.current;
    const io = el
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
      : null;
    if (el && io) io.observe(el);

    return () => {
      window.removeEventListener("pointermove", onMove);
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        frameloop={reduced ? "demand" : visible ? "always" : "never"}
        aria-hidden="true"
      >
        <ParticleField pointer={pointer} />
        <CoreGeometry pointer={pointer} />
      </Canvas>
    </div>
  );
}
