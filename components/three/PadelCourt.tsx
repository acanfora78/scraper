"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createCourtLinesTexture, createNetTexture } from "./textures";

const STAGES = {
  floor: [0.0, 0.14],
  lines: [0.12, 0.26],
  posts: [0.24, 0.42],
  net: [0.4, 0.56],
  glass: [0.54, 0.74],
  lights: [0.7, 0.92],
  settle: [0.9, 1.0],
} as const;

function progressInStage(p: number, [start, end]: readonly [number, number]) {
  if (p <= start) return 0;
  if (p >= end) return 1;
  return (p - start) / (end - start);
}

function ease(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

const COURT_W = 5;
const COURT_L = 10;
const WALL_H = 2.2;

function Floor({ stageRef }: { stageRef: MutableRefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    const t = ease(progressInStage(stageRef.current, STAGES.floor));
    if (mesh.current) {
      mesh.current.scale.set(t, 1, t);
    }
    if (mat.current) mat.current.opacity = t;
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[COURT_W + 1.4, COURT_L + 1.4]} />
      <meshStandardMaterial
        ref={mat}
        color="#08321f"
        roughness={0.85}
        metalness={0.05}
        transparent
      />
    </mesh>
  );
}

function CourtLines({ stageRef }: { stageRef: MutableRefObject<number> }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const texture = useMemo(() => createCourtLinesTexture(), []);

  useFrame(() => {
    const t = ease(progressInStage(stageRef.current, STAGES.lines));
    if (mat.current) mat.current.opacity = t;
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <planeGeometry args={[COURT_W, COURT_L]} />
      <meshBasicMaterial ref={mat} map={texture} transparent opacity={0} />
    </mesh>
  );
}

function Posts({ stageRef }: { stageRef: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const positions: [number, number][] = [
    [-COURT_W / 2, -COURT_L / 2],
    [COURT_W / 2, -COURT_L / 2],
    [-COURT_W / 2, COURT_L / 2],
    [COURT_W / 2, COURT_L / 2],
  ];

  useFrame(() => {
    const t = ease(progressInStage(stageRef.current, STAGES.posts));
    if (group.current) {
      group.current.children.forEach((child) => {
        child.scale.y = Math.max(0.001, t);
      });
    }
  });

  return (
    <group ref={group}>
      {positions.map(([x, z], i) => (
        <mesh key={i} position={[x, WALL_H / 2, z]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, WALL_H, 12]} />
          <meshStandardMaterial color="#111815" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Net({ stageRef }: { stageRef: MutableRefObject<number> }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => createNetTexture(), []);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 1);

  useFrame(() => {
    const t = ease(progressInStage(stageRef.current, STAGES.net));
    if (mat.current) mat.current.opacity = t * 0.95;
    if (mesh.current) mesh.current.scale.y = Math.max(0.001, t);
  });

  return (
    <mesh ref={mesh} position={[0, 0.44, 0]}>
      <planeGeometry args={[COURT_W, 0.88]} />
      <meshBasicMaterial
        ref={mat}
        map={texture}
        transparent
        opacity={0}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function GlassWalls({ stageRef }: { stageRef: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);

  useFrame(() => {
    const t = ease(progressInStage(stageRef.current, STAGES.glass));
    if (group.current) {
      group.current.children.forEach((child) => {
        child.scale.y = Math.max(0.001, t);
      });
    }
  });

  const glassMat = (
    <meshPhysicalMaterial
      color="#dff5ea"
      transparent
      opacity={0.16}
      roughness={0.05}
      metalness={0}
      transmission={0.9}
      thickness={0.2}
      side={THREE.DoubleSide}
    />
  );

  return (
    <group ref={group}>
      {/* back wall */}
      <mesh position={[0, WALL_H / 2, -COURT_L / 2 - 0.02]}>
        <planeGeometry args={[COURT_W, WALL_H]} />
        {glassMat}
      </mesh>
      <mesh position={[0, WALL_H / 2, COURT_L / 2 + 0.02]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[COURT_W, WALL_H]} />
        {glassMat}
      </mesh>
      {/* side walls (lower half, typical padel glass) */}
      <mesh
        position={[-COURT_W / 2 - 0.02, WALL_H * 0.3, -COURT_L / 4]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <planeGeometry args={[COURT_L / 2, WALL_H * 0.6]} />
        {glassMat}
      </mesh>
      <mesh
        position={[COURT_W / 2 + 0.02, WALL_H * 0.3, -COURT_L / 4]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[COURT_L / 2, WALL_H * 0.6]} />
        {glassMat}
      </mesh>
    </group>
  );
}

function StadiumLights({ stageRef }: { stageRef: MutableRefObject<number> }) {
  const lightsRef = useRef<THREE.SpotLight[]>([]);
  const positions: [number, number, number][] = [
    [-3.2, 4.2, -5],
    [3.2, 4.2, -5],
    [-3.2, 4.2, 5],
    [3.2, 4.2, 5],
  ];

  useFrame(() => {
    const t = ease(progressInStage(stageRef.current, STAGES.lights));
    lightsRef.current.forEach((light) => {
      if (light) light.intensity = 8 + t * 55;
    });
  });

  return (
    <>
      {positions.map((pos, i) => (
        <spotLight
          key={i}
          ref={(el) => {
            if (el) lightsRef.current[i] = el;
          }}
          position={pos}
          angle={0.5}
          penumbra={0.6}
          intensity={8}
          color="#eafff2"
          target-position={[0, 0, 0]}
        />
      ))}
    </>
  );
}

function CameraRig({
  pointerRef,
}: {
  pointerRef: MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();
  const base = useMemo(() => new THREE.Vector3(0, 3.4, 8), []);

  useFrame(() => {
    const { x, y } = pointerRef.current;
    camera.position.x += (base.x + x * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (base.y - y * 0.5 - camera.position.y) * 0.04;
    camera.position.z = base.z;
    camera.lookAt(0, 0.6, 0);
  });

  return null;
}

function Scene({
  stageRef,
  pointerRef,
}: {
  stageRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <>
      <color attach="background" args={["#050807"]} />
      <fog attach="fog" args={["#050807", 8, 22]} />
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#0fe873", "#050807", 0.25]} />

      <Floor stageRef={stageRef} />
      <CourtLines stageRef={stageRef} />
      <Posts stageRef={stageRef} />
      <Net stageRef={stageRef} />
      <GlassWalls stageRef={stageRef} />
      <StadiumLights stageRef={stageRef} />
      <CameraRig pointerRef={pointerRef} />
    </>
  );
}

export default function PadelCourt({
  stageRef,
  pointerRef,
}: {
  stageRef: MutableRefObject<number>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.4, 8], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Scene stageRef={stageRef} pointerRef={pointerRef} />
    </Canvas>
  );
}
