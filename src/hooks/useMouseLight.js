import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '../context/SceneContext';

export const useMouseLight = () => {
  const lightRef = useRef(null);
  const { mouseRef, scrollRef } = useScene();
  const target = useRef(new THREE.Vector3(2, 3, 4));

  useFrame(() => {
    if (!lightRef.current) return;
    const s = scrollRef.current.progress;
    const m = mouseRef.current;

    target.current.set(
      m.x * 3.5 + 1,
      m.y * 2.5 + 2.5 - s * 1.5,
      4 - s * 0.5
    );

    lightRef.current.position.lerp(target.current, 0.05);
    lightRef.current.intensity = 0.8 + Math.sin(Date.now() * 0.001) * 0.15;
  });

  return lightRef;
};

export default useMouseLight;
