import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useScene } from '../../context/SceneContext';

const WOOD = { roughness: 0.58, metalness: 0.05 };

const makeHelixCurve = (turns, radius, height, phase = 0) => {
  const points = [];
  const segments = 48;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * Math.PI * 2 * turns + phase;
    const y = (t - 0.5) * height;
    const r = radius * (0.8 + Math.sin(t * Math.PI) * 0.2);
    points.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  return new THREE.CatmullRomCurve3(points);
};

const HelixStrand = ({ curve, color, tube = 0.05 }) => {
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 64, tube, 8, false), [curve, tube]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} {...WOOD} />
    </mesh>
  );
};

const HelixSculpture = ({ position = [0, 0, 0] }) => {
  const groupRef = useRef();
  const glowRef = useRef();
  const { mouseRef } = useScene();

  const curveA = useMemo(() => makeHelixCurve(2.4, 0.32, 2, 0), []);
  const curveB = useMemo(() => makeHelixCurve(2.4, 0.32, 2, Math.PI), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouseRef.current.y * 0.03,
      0.04
    );
    if (glowRef.current) {
      glowRef.current.intensity = 2.2 + Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.28}>
        <mesh position={[0, -1.45, 0]} scale={[1.4, 0.55, 1.2]}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#2a2018" roughness={0.98} metalness={0.01} />
        </mesh>

        <mesh position={[0, -0.95, 0]}>
          <cylinderGeometry args={[0.5, 0.55, 0.1, 16]} />
          <meshStandardMaterial color="#4a3020" roughness={0.9} />
        </mesh>

        <group position={[0, 0.2, 0]}>
          <HelixStrand curve={curveA} color="#7a5030" tube={0.052} />
          <HelixStrand curve={curveB} color="#a07048" tube={0.044} />
        </group>

        <mesh position={[0, 0.15, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial
            color="#FFAA44"
            emissive="#FF9922"
            emissiveIntensity={3}
            transparent
            opacity={0.95}
          />
        </mesh>
        <pointLight ref={glowRef} position={[0, 0.15, 0]} color="#FF9922" intensity={2.2} distance={6} decay={2} />
      </Float>
    </group>
  );
};

export default HelixSculpture;
