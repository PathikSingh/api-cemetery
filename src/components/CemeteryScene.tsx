'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Stars, 
  Text, 
  Float, 
  PerspectiveCamera,
  Sparkles
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';
import { DeadApi } from '@/types';

const AsteroidField = ({ count = 60 }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [asteroids] = useState(() => Array.from({ length: count }).map(() => ({
    position: [
      (Math.random() - 0.5) * 80,
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 80
    ] as [number, number, number],
    scale: Math.random() * 0.5 + 0.1,
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [number, number, number],
  })));

  useFrame(() => {
    if (groupRef.current) groupRef.current.rotation.y += 0.0002;
  });

  return (
    <group ref={groupRef}>
      {asteroids.map((a, i) => (
        <mesh key={i} position={a.position} scale={a.scale} rotation={a.rotation}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#222" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

const SpaceGravestone = ({ position, api }: { position: [number, number, number], api: DeadApi }) => {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const highlightColor = hovered ? '#ffffff' : '#444444';

  return (
    <group 
      position={position}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      onClick={() => router.push(`/memorial/${api.slug}`)}
    >
      <Float speed={2} rotationIntensity={hovered ? 1.5 : 0.5} floatIntensity={hovered ? 1.5 : 0.5}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 1.8, 0.4]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} metalness={0.3} />
        </mesh>

        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.4, 32, 1, false, 0, Math.PI]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} metalness={0.3} />
        </mesh>

        <mesh scale={[1.02, 1.02, 1.02]} position={[0, 0.1, 0]}>
          <boxGeometry args={[1.2, 1.8, 0.38]} />
          <meshBasicMaterial color={highlightColor} transparent opacity={hovered ? 0.3 : 0.05} wireframe />
        </mesh>

        <Text position={[0, 0.4, 0.21]} fontSize={0.14} color={hovered ? "#ffffff" : "#cccccc"} fontStyle="bold" anchorX="center" maxWidth={1}>
          <meshBasicMaterial attach="material" color={hovered ? "#ffffff" : "#aaaaaa"} />
          {api.name.toUpperCase()}
        </Text>

        <Text position={[0, -0.2, 0.21]} fontSize={0.06} color={hovered ? "#aaaaaa" : "#666666"} anchorX="center" maxWidth={0.9} fontStyle="italic">
          {api.companySlug.toUpperCase()}
        </Text>
      </Float>

      <pointLight position={[0, 2, 2]} intensity={hovered ? 4 : 0} color="#ffffff" distance={6} />
    </group>
  );
};

export default function CemeteryScene({ deadApis }: { deadApis: DeadApi[] }) {
  const [mounted, setMounted] = useState(false);
  const [positions, setPositions] = useState<Array<[number, number, number]>>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setPositions(deadApis.map((_, index) => {
      const angle = (index / deadApis.length) * Math.PI * 2;
      const radius = 10 + (Math.random() * 4 - 2); 
      const y = (Math.random() - 0.5) * 6;
      return [Math.cos(angle) * radius, y, Math.sin(angle) * radius] as [number, number, number];
    }));
  }, [deadApis]);

  if (!mounted) return <div className="w-full h-full bg-black rounded-[2rem]" />;

  return (
    <div className="w-full h-[800px] bg-[#000] rounded-[2rem] overflow-hidden border border-white/10 relative group">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-20 transition-opacity duration-1000 z-10">
        <div className="w-64 h-64 border border-white/20 rounded-full border-dashed animate-[spin_60s_linear_infinite]"></div>
      </div>

      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 5, 25]} fov={30} />
        <OrbitControls enablePan={false} minDistance={15} maxDistance={40} autoRotate autoRotateSpeed={0.3} />
        
        <color attach="background" args={['#000']} />
        <Stars radius={200} depth={50} count={15000} factor={4} saturation={0} fade speed={1} />
        
        <directionalLight position={[30, 20, 10]} intensity={3} castShadow shadow-mapSize={[2048, 2048]} />
        <pointLight position={[-20, -10, -10]} intensity={1.5} color="#4466ff" />
        <ambientLight intensity={0.2} />

        <AsteroidField count={120} />
        
        {deadApis.map((api, index) => (
          <SpaceGravestone key={api.slug} api={api} position={positions[index] || [0, 0, 0]} />
        ))}
        
        <Sparkles count={500} scale={50} size={1.5} speed={0.2} opacity={0.4} color="#ffffff" />
        
        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} />
          <Noise opacity={0.025} />
          <Vignette eskil={false} offset={0.3} darkness={0.9} />
          <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.002, 0.002)} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
