'use client';

import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  OrbitControls,
  PerspectiveCamera,
  Sparkles,
  Stars,
  Text,
} from '@react-three/drei';
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';
import { DeadApi } from '@/types';

type CemeterySceneProps = {
  deadApis: DeadApi[];
  onHoverChange?: (api: DeadApi | null) => void;
};

const pseudoRandom = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

const AsteroidField = ({ count = 80 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const asteroids = useMemo(
    () =>
      Array.from({ length: count }).map((_, index) => {
        const seed = index + 1;
        const x = (pseudoRandom(seed * 1.1) - 0.5) * 90;
        const y = (pseudoRandom(seed * 1.7) - 0.5) * 30;
        const z = (pseudoRandom(seed * 2.3) - 0.5) * 90;
        const scale = pseudoRandom(seed * 2.9) * 0.45 + 0.08;

        return {
        position: [
          x,
          y,
          z,
        ] as [number, number, number],
        scale,
        rotation: [
          pseudoRandom(seed * 3.1) * Math.PI,
          pseudoRandom(seed * 3.7) * Math.PI,
          pseudoRandom(seed * 4.3) * Math.PI,
        ] as [number, number, number],
      };
      }),
    [count]
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.015;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0001) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {asteroids.map((asteroid, index) => (
        <mesh
          key={index}
          position={asteroid.position}
          scale={asteroid.scale}
          rotation={asteroid.rotation}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#232634" roughness={0.92} metalness={0.08} />
        </mesh>
      ))}
    </group>
  );
};

const OrbitRing = ({
  radius,
  color,
  speed,
  offset = 0,
}: {
  radius: number;
  color: string;
  speed: number;
  offset?: number;
}) => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * speed;
      ringRef.current.rotation.x = Math.PI / 2.45 + offset;
    }
  });

  return (
    <mesh ref={ringRef} position={[0, -1.4, 0]}>
      <torusGeometry args={[radius, 0.025, 16, 180]} />
      <meshBasicMaterial color={color} transparent opacity={0.34} />
    </mesh>
  );
};

const SceneCore = () => {
  const coreRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.09;
      coreRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.25;
    }
  });

  return (
    <group ref={coreRef}>
      <mesh position={[0, -0.8, 0]}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial color="#8aacff" transparent opacity={0.13} />
      </mesh>
      <mesh position={[0, -0.8, 0]} scale={[1.8, 0.22, 1.8]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color="#ff546c" transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

const NebulaCloud = ({
  position,
  color,
  scale,
}: {
  position: [number, number, number];
  color: string;
  scale: [number, number, number];
}) => (
  <mesh position={position} scale={scale}>
    <sphereGeometry args={[1, 24, 24]} />
    <meshBasicMaterial color={color} transparent opacity={0.08} />
  </mesh>
);

const SpaceGravestone = ({
  api,
  position,
  onHoverChange,
}: {
  api: DeadApi;
  position: [number, number, number];
  onHoverChange?: (api: DeadApi | null) => void;
}) => {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const groupRef = useRef<THREE.Group>(null);
  const severityGlow = hovered ? '#a8d6ff' : '#4c5670';

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.85 + position[0]) * 0.16;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => {
        setHovered(true);
        onHoverChange?.(api);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        onHoverChange?.(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={() => router.push(`/memorial/${api.slug}`)}
    >
      <Float speed={hovered ? 2.8 : 1.8} rotationIntensity={hovered ? 0.8 : 0.3} floatIntensity={hovered ? 1.8 : 0.8}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.4, 2.1, 0.52]} />
          <meshStandardMaterial color="#272a34" roughness={0.58} metalness={0.42} />
        </mesh>

        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.45, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#2f3340" roughness={0.5} metalness={0.35} />
        </mesh>

        <mesh position={[0, 0.2, 0.24]} scale={hovered ? [1.08, 1.08, 1] : [1.04, 1.04, 1]}>
          <planeGeometry args={[1.1, 1.65]} />
          <meshBasicMaterial color="#98bfff" transparent opacity={hovered ? 0.1 : 0.03} />
        </mesh>

        <mesh position={[0, -1.3, -0.04]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.46, 0.56, 64]} />
          <meshBasicMaterial color={severityGlow} transparent opacity={hovered ? 0.75 : 0.18} />
        </mesh>

        <Text
          position={[0, 0.48, 0.28]}
          fontSize={0.14}
          color={hovered ? '#ffffff' : '#d8e0ff'}
          anchorX="center"
          maxWidth={1.05}
          textAlign="center"
        >
          {api.name.toUpperCase()}
        </Text>

        <Text
          position={[0, -0.22, 0.28]}
          fontSize={0.065}
          color={hovered ? '#a8d6ff' : '#7b8298'}
          anchorX="center"
          maxWidth={1}
        >
          {api.companySlug.toUpperCase()}
        </Text>

        <Text
          position={[0, -0.58, 0.28]}
          fontSize={0.052}
          color={hovered ? '#ffb0bc' : '#8f7380'}
          anchorX="center"
          maxWidth={0.95}
        >
          {api.diedDate.split('-')[0]}
        </Text>
      </Float>

      <pointLight
        position={[0, 1.7, 1.8]}
        intensity={hovered ? 7 : 0.9}
        color={hovered ? '#cfe4ff' : '#7ea3ff'}
        distance={hovered ? 10 : 4}
      />
    </group>
  );
};

export default function CemeteryScene({
  deadApis,
  onHoverChange,
}: CemeterySceneProps) {
  const positions = useMemo<Array<[number, number, number]>>(
    () =>
      deadApis.map((_, index) => {
        const angle = (index / Math.max(deadApis.length, 1)) * Math.PI * 2;
        const radius = 9 + (index % 2) * 2.4 + pseudoRandom(index + 0.5) * 1.5;
        const y = (pseudoRandom(index + 8.4) - 0.5) * 3.5;
        return [
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius,
        ] as [number, number, number];
      }),
    [deadApis]
  );

  return (
    <div className="relative h-[72svh] min-h-[640px] w-full overflow-hidden bg-[radial-gradient(circle_at_50%_28%,rgba(137,176,255,0.12),transparent_30%),radial-gradient(circle_at_50%_85%,rgba(255,91,118,0.12),transparent_32%),#02040b]">
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(1,3,8,0.1)_55%,rgba(1,3,8,0.45)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[14%] z-10 h-px bg-[linear-gradient(90deg,transparent,rgba(121,167,255,0.45),transparent)]" />
      <div className="scan-beam pointer-events-none absolute inset-x-[12%] top-0 z-10 h-full opacity-70" />

      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 4.5, 20]} fov={34} />
        <OrbitControls
          enablePan={false}
          minDistance={12}
          maxDistance={28}
          minPolarAngle={Math.PI / 3.5}
          maxPolarAngle={Math.PI / 1.9}
          autoRotate
          autoRotateSpeed={0.38}
        />

        <color attach="background" args={['#02040b']} />
        <fog attach="fog" args={['#02040b', 18, 42]} />

        <Stars radius={180} depth={80} count={12000} factor={3.4} saturation={0.2} fade speed={0.6} />
        <Sparkles count={240} scale={[28, 18, 28]} size={2.4} speed={0.25} opacity={0.5} color="#dce7ff" />

        <ambientLight intensity={0.72} color="#7ca4ff" />
        <directionalLight
          position={[18, 14, 8]}
          intensity={3.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          color="#d7e6ff"
        />
        <pointLight position={[-14, -4, -6]} intensity={3.4} color="#5b8eff" />
        <pointLight position={[10, 2, 8]} intensity={2.2} color="#ff5973" />
        <spotLight position={[0, 11, 0]} angle={0.42} penumbra={0.8} intensity={18} color="#7ea3ff" />

        <NebulaCloud position={[-10, 7, -10]} color="#799eff" scale={[8, 4, 8]} />
        <NebulaCloud position={[8, 1, -14]} color="#ff5d73" scale={[7, 3.5, 7]} />
        <NebulaCloud position={[0, -6, 0]} color="#93f0d6" scale={[12, 1.8, 12]} />

        <SceneCore />
        <OrbitRing radius={8.3} color="#7ea3ff" speed={0.12} />
        <OrbitRing radius={11.1} color="#ff6078" speed={-0.08} offset={0.14} />
        <OrbitRing radius={13.6} color="#8ef3d6" speed={0.04} offset={-0.18} />

        <AsteroidField count={110} />

        {deadApis.map((api, index) => (
          <SpaceGravestone
            key={api.slug}
            api={api}
            position={positions[index] ?? [0, 0, 0]}
            onHoverChange={onHoverChange}
          />
        ))}

        <EffectComposer enableNormalPass={false}>
          <Bloom luminanceThreshold={0.24} mipmapBlur intensity={1.8} />
          <Noise opacity={0.03} />
          <Vignette eskil={false} offset={0.24} darkness={0.92} />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.0014, 0.0014)}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
