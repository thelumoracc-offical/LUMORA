import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useScene } from '../../context/SceneContext';
import { ParallaxGroup } from './CameraRig';

const WOOD = { roughness: 0.55, metalness: 0.08 };

const makeHelixCurve = (turns, radius, height, phase = 0) => {
  const points = [];
  const segments = 80;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * Math.PI * 2 * turns + phase;
    const y = (t - 0.5) * height;
    const r = radius * (0.85 + Math.sin(t * Math.PI) * 0.15);
    points.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  return new THREE.CatmullRomCurve3(points);
};

const HelixStrand = ({ curve, color, tube = 0.045 }) => {
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 120, tube, 12, false), [curve, tube]);
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color={color} {...WOOD} />
    </mesh>
  );
};

const HelixSculpture = () => {
  const groupRef = useRef();
  const glowRef = useRef();
  const { mouseRef, scrollRef } = useScene();

  const curveA = useMemo(() => makeHelixCurve(2.2, 0.28, 1.8, 0), []);
  const curveB = useMemo(() => makeHelixCurve(2.2, 0.28, 1.8, Math.PI), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.08;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouseRef.current.y * 0.06,
      0.03
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      -0.1 - scrollRef.current.progress * 2,
      0.04
    );
    if (glowRef.current) {
      glowRef.current.intensity = 2.5 + Math.sin(state.clock.elapsedTime * 1.5) * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[2.4, 0, 0]}>
      <Float speed={1.3} rotationIntensity={0.08} floatIntensity={0.25}>
        {/* Rough stone pedestal */}
        <mesh position={[0, -1.55, 0]} castShadow receiveShadow scale={[1.3, 0.5, 1.1]}>
          <dodecahedronGeometry args={[1.1, 0]} />
          <meshStandardMaterial color="#3D2E26" roughness={0.95} metalness={0.02} />
        </mesh>
        <mesh position={[0, -1.15, 0]} castShadow>
          <cylinderGeometry args={[0.55, 0.65, 0.12, 32]} />
          <meshStandardMaterial color="#5D3A23" roughness={0.88} />
        </mesh>

        {/* Double helix wooden flame */}
        <group position={[0, 0.15, 0]}>
          <HelixStrand curve={curveA} color="#8B5E3C" tube={0.048} />
          <HelixStrand curve={curveB} color="#B98A63" tube={0.042} />
        </group>

        {/* Inner warm glow */}
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#FFB860"
            emissive="#FFB860"
            emissiveIntensity={3}
            transparent
            opacity={0.9}
          />
        </mesh>
        <pointLight ref={glowRef} position={[0, 0.1, 0]} color="#FFB860" intensity={2.5} distance={6} decay={2} />
        <spotLight
          position={[0, 0.5, 0.5]}
          angle={0.6}
          penumbra={1}
          intensity={1.5}
          color="#FFB860"
          distance={8}
          castShadow
        />
      </Float>
    </group>
  );
};

const FloatingObjects = () => (
  <>
    <ParallaxGroup depth={2.5} speed={0.5}>
      <mesh position={[-4, 0, -8]} scale={2}>
        <torusGeometry args={[1, 0.03, 8, 32]} />
        <meshStandardMaterial color="#5D3A23" transparent opacity={0.12} roughness={0.9} />
      </mesh>
    </ParallaxGroup>

    <ParallaxGroup depth={1} speed={0.25}>
      <HelixSculpture />
    </ParallaxGroup>
  </>
);

export default FloatingObjects;
