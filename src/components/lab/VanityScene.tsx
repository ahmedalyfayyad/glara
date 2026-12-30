"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useTexture } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

export type VanityConfig = {
  /** Finish key from the catalogue: sage, oak, walnut or white. */
  finish: string;
  /** Centimetres. */
  width: number;
  depth: number;
  height: number;
  basin: "single" | "double";
  open: boolean;
};

const TOP_T = 0.05; // the white basin slab
const RECESS = 0.022; // the finger gap above each drawer, in place of a handle
const FRONT_T = 0.02;
const BOARD = 0.016;
/** The wood crop covers one 80 cm drawer front; wider units repeat it at that scale. */
const GRAIN_W = 0.8;
const GRAIN_H = 0.26;

type Look = { color: string; texture?: string; gloss?: boolean };

const LOOKS: Record<string, Look> = {
  sage: { color: "#8d9470" },
  oak: { color: "#ffffff", texture: "/textures/oak.jpg" },
  walnut: { color: "#ffffff", texture: "/textures/walnut.jpg" },
  white: { color: "#f4f3f0", gloss: true },
};

const CERAMIC = { color: "#fbfbfa", roughness: 0.16, clearcoat: 0.8, clearcoatRoughness: 0.08 };
// Low metalness on purpose: with no environment map, real metal renders black.
const BRASS = { color: "#c9a468", metalness: 0.15, roughness: 0.32 };

type Vec3 = [number, number, number];

function Board({ size, position, look, map }: { size: Vec3; position: Vec3; look: Look; map?: THREE.Texture }) {
  const [w, h, d] = size;
  // Each board gets its own clone so the repeat can match its own footprint.
  const grain = useMemo(() => {
    if (!map) return null;
    const clone = map.clone();
    clone.wrapS = clone.wrapT = THREE.MirroredRepeatWrapping;
    clone.repeat.set(Math.max(w, d) / GRAIN_W, h / GRAIN_H);
    clone.anisotropy = 8;
    clone.needsUpdate = true;
    return clone;
  }, [map, w, h, d]);

  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        key={grain ? "grain" : "plain"}
        map={grain}
        color={look.color}
        roughness={look.gloss ? 0.12 : 0.62}
        clearcoat={look.gloss ? 0.9 : 0}
        clearcoatRoughness={0.06}
      />
    </mesh>
  );
}

/** A slab with rounded rectangular openings, so the bowls are really sunk into it. */
function BasinTop({ width, depth, double, y }: { width: number; depth: number; double: boolean; y: number }) {
  const { geometry, bowls } = useMemo(() => {
    const cell = double ? width / 2 : width;
    const bowlW = Math.min(cell * 0.76, 0.75);
    const bowlD = depth * 0.56;
    const centres = double ? [-width / 4, width / 4] : [0];
    const z = depth * 0.06;

    const slab = new THREE.Shape();
    slab.moveTo(-width / 2, -depth / 2);
    slab.lineTo(width / 2, -depth / 2);
    slab.lineTo(width / 2, depth / 2);
    slab.lineTo(-width / 2, depth / 2);
    slab.closePath();

    for (const x of centres) {
      const r = Math.min(0.04, bowlD / 3);
      const [l, rt, b, t] = [x - bowlW / 2, x + bowlW / 2, -z - bowlD / 2, -z + bowlD / 2];
      const hole = new THREE.Path();
      hole.moveTo(l + r, b);
      hole.lineTo(rt - r, b);
      hole.quadraticCurveTo(rt, b, rt, b + r);
      hole.lineTo(rt, t - r);
      hole.quadraticCurveTo(rt, t, rt - r, t);
      hole.lineTo(l + r, t);
      hole.quadraticCurveTo(l, t, l, t - r);
      hole.lineTo(l, b + r);
      hole.quadraticCurveTo(l, b, l + r, b);
      slab.holes.push(hole);
    }

    const extruded = new THREE.ExtrudeGeometry(slab, { depth: TOP_T, bevelEnabled: false, curveSegments: 10 });
    extruded.rotateX(-Math.PI / 2);
    return { geometry: extruded, bowls: centres.map((x) => ({ x, z, w: bowlW, d: bowlD })) };
  }, [width, depth, double]);

  return (
    <group position={[0, y, 0]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial {...CERAMIC} />
      </mesh>
      {bowls.map((bowl) => (
        <group key={bowl.x}>
          <mesh position={[bowl.x, 0.004, bowl.z]} receiveShadow>
            <boxGeometry args={[bowl.w, 0.008, bowl.d]} />
            <meshPhysicalMaterial {...CERAMIC} color="#eeeeec" />
          </mesh>
          <mesh position={[bowl.x, 0.009, bowl.z]}>
            <cylinderGeometry args={[0.02, 0.02, 0.004, 28]} />
            <meshStandardMaterial {...BRASS} />
          </mesh>
          <Tap x={bowl.x} z={-depth / 2 + 0.05} />
        </group>
      ))}
    </group>
  );
}

function Tap({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, TOP_T, z]}>
      <mesh position={[0, 0.065, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.13, 28]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
      <mesh position={[0, 0.095, 0.055]} rotation={[Math.PI / 2 + 0.22, 0, 0]} castShadow>
        <cylinderGeometry args={[0.011, 0.011, 0.12, 24]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
      <mesh position={[0.025, 0.14, 0]} castShadow>
        <boxGeometry args={[0.07, 0.009, 0.013]} />
        <meshStandardMaterial {...BRASS} />
      </mesh>
    </group>
  );
}

/** Two plain drawers under a white basin slab, each with a recess above it to pull by. */
function Vanity({ config, look, map }: { config: VanityConfig; look: Look; map?: THREE.Texture }) {
  const width = config.width / 100;
  const depth = config.depth / 100;
  const body = Math.max(config.height / 100 - TOP_T, 0.15);
  const frontH = (body - RECESS * 2) / 2;
  const inner = width - BOARD * 2;

  // Sized to stay in frame: a three-metre unit is drawn smaller, not cropped.
  const scale = Math.min(1, 1.05 / width, 0.75 / (body + TOP_T));

  return (
    <group scale={scale} position={[0, (-(body + TOP_T) * scale) / 2, 0]}>
      <Board look={look} map={map} size={[BOARD, body, depth]} position={[-width / 2 + BOARD / 2, body / 2, 0]} />
      <Board look={look} map={map} size={[BOARD, body, depth]} position={[width / 2 - BOARD / 2, body / 2, 0]} />
      <Board look={look} map={map} size={[inner, BOARD, depth - FRONT_T]} position={[0, BOARD / 2, -FRONT_T / 2]} />
      {/* back panel, and the shaded strip you see through the finger gap */}
      <mesh position={[0, body / 2, -depth / 2 + 0.005]}>
        <boxGeometry args={[inner, body, 0.01]} />
        <meshStandardMaterial color="#b9b2a6" roughness={0.9} />
      </mesh>

      {[0, 1].map((index) => {
        const y = body - RECESS - frontH / 2 - index * (frontH + RECESS);
        const slide = config.open ? depth * (index === 0 ? 0.55 : 0.25) : 0;
        const boxH = frontH * 0.72;
        const boxD = depth - 0.06;
        const boxY = y - (frontH - boxH) / 2 + 0.006;
        return (
          <group key={index}>
            {/* the rail behind the gap, in the finish, set back from the front */}
            <Board
              look={look}
              map={map}
              size={[inner, RECESS + 0.02, BOARD]}
              position={[0, y + frontH / 2 + RECESS / 2, depth / 2 - 0.02]}
            />
            <group position={[0, 0, slide]}>
              <Board look={look} map={map} size={[width, frontH, FRONT_T]} position={[0, y, depth / 2 + FRONT_T / 2]} />
              {[-1, 1].map((side) => (
                <mesh key={side} position={[side * (inner / 2 - 0.012), boxY, 0.01]}>
                  <boxGeometry args={[0.012, boxH, boxD]} />
                  <meshStandardMaterial color="#cfc6b8" roughness={0.8} />
                </mesh>
              ))}
              <mesh position={[0, boxY - boxH / 2, 0.01]} receiveShadow>
                <boxGeometry args={[inner - 0.02, 0.01, boxD]} />
                <meshStandardMaterial color="#cfc6b8" roughness={0.8} />
              </mesh>
            </group>
          </group>
        );
      })}

      <BasinTop width={width + 0.006} depth={depth + FRONT_T} double={config.basin === "double"} y={body} />
    </group>
  );
}

function Textured({ config, look, url }: { config: VanityConfig; look: Look; url: string }) {
  const map = useTexture(url, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
  });
  return <Vanity config={config} look={look} map={map} />;
}

export function VanityScene({ config }: { config: VanityConfig }) {
  const look = LOOKS[config.finish] ?? LOOKS.sage;

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.95, 0.75, 2.15], fov: 34 }}
      gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}
      style={{ touchAction: "pan-y" }}
    >
      <color attach="background" args={["#faf9f7"]} />

      {/* A studio rig rather than an HDR: nothing to fetch at runtime. */}
      <hemisphereLight args={["#ffffff", "#e6ddd0", 1.5]} />
      <directionalLight
        position={[1.8, 3.2, 3]}
        intensity={1.7}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={9}
        shadow-camera-left={-1.4}
        shadow-camera-right={1.4}
        shadow-camera-top={1.4}
        shadow-camera-bottom={-1.4}
      />
      <directionalLight position={[-2.6, 1.6, 1.4]} intensity={0.5} />

      <Suspense fallback={null}>
        {look.texture ? (
          <Textured key={look.texture} config={config} look={look} url={look.texture} />
        ) : (
          <Vanity config={config} look={look} />
        )}
      </Suspense>
      <ContactShadows position={[0, -0.52, 0]} opacity={0.28} scale={3.4} blur={2.8} far={1.2} resolution={512} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.05}
        minAzimuthAngle={-Math.PI / 2.4}
        maxAzimuthAngle={Math.PI / 2.4}
        makeDefault
      />
    </Canvas>
  );
}
