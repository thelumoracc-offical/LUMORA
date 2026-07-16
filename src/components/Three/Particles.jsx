import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Particles = ({ count = 30, spread = 10, depth = 0, size = 0.03, opacity = 0.4 }) => {
  const meshRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.5 + depth;
    }
    return arr;
  }, [count, spread, depth]);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.012;
  });

  return (
    <points ref={meshRef} position={[0, 0, depth]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color="#FFB860"
        transparent
        opacity={opacity}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export const HeroParticles = () => (
  <Particles count={35} spread={10} depth={0} size={0.028} opacity={0.45} />
);

export const ParticleField = () => (
  <Particles count={40} spread={12} depth={0} size={0.03} opacity={0.35} />
);

export default Particles;
