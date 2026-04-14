import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// We pass theme as a prop to avoid context issues inside Canvas
function FloatingParticles({ isBright }: { isBright: boolean }) {
  const meshRef = useRef<THREE.Points>(null);
  const count = 800;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;

      const t = Math.random();
      if (isBright) {
        // Warm pastels: sakura pink, peach, soft lavender
        if (t < 0.33) {
          col[i * 3] = 0.95; col[i * 3 + 1] = 0.6; col[i * 3 + 2] = 0.7;
        } else if (t < 0.66) {
          col[i * 3] = 1.0; col[i * 3 + 1] = 0.75; col[i * 3 + 2] = 0.5;
        } else {
          col[i * 3] = 0.75; col[i * 3 + 1] = 0.6; col[i * 3 + 2] = 0.9;
        }
      } else {
        // Space: green, blue, purple
        if (t < 0.33) {
          col[i * 3] = 0.2; col[i * 3 + 1] = 0.8; col[i * 3 + 2] = 0.5;
        } else if (t < 0.66) {
          col[i * 3] = 0.2; col[i * 3 + 1] = 0.5; col[i * 3 + 2] = 0.9;
        } else {
          col[i * 3] = 0.5; col[i * 3 + 1] = 0.3; col[i * 3 + 2] = 0.9;
        }
      }
    }
    return [pos, col];
  }, [isBright]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={isBright ? 0.5 : 0.7} sizeAttenuation />
    </points>
  );
}

function FloatingSphere({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[0.6, 1]} />
      <meshStandardMaterial color={color} transparent opacity={0.15} wireframe />
    </mesh>
  );
}

interface HeroSceneProps {
  isBright?: boolean;
}

export default function HeroScene({ isBright = false }: HeroSceneProps) {
  const colors = isBright
    ? { c1: '#e8788a', c2: '#e8945a', c3: '#a87ccf', light1: '#e8788a', light2: '#e8945a' }
    : { c1: '#22c55e', c2: '#3b82f6', c3: '#8b5cf6', light1: '#22c55e', light2: '#3b82f6' };

  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={isBright ? 0.6 : 0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color={colors.light1} />
        <pointLight position={[-5, -5, 5]} intensity={0.3} color={colors.light2} />
        <FloatingParticles isBright={isBright} />
        <FloatingSphere position={[-3, 1, -2]} color={colors.c1} speed={0.5} />
        <FloatingSphere position={[3, -1, -3]} color={colors.c2} speed={0.7} />
        <FloatingSphere position={[0, 2, -4]} color={colors.c3} speed={0.4} />
      </Canvas>
    </div>
  );
}

