import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '../context/SceneContext';

export const useSmoothCamera = () => {
  const { camera } = useThree();
  const { mouseRef, scrollRef } = useScene();
  const targetPos = useRef(new THREE.Vector3(1.2, 0.4, 6));
  const lookAt = useRef(new THREE.Vector3(2, 0, 0));

  useFrame(() => {
    const s = scrollRef.current.progress;
    const m = mouseRef.current;

    targetPos.current.set(
      1.2 + m.x * 0.35 + s * 0.3,
      0.4 - s * 1.5 + m.y * 0.18,
      6 - s * 1.2
    );

    lookAt.current.set(2 + m.x * 0.15, -s * 0.8 + m.y * 0.08, 0);

    camera.position.lerp(targetPos.current, 0.035);
    camera.lookAt(lookAt.current);
  });
};

export default useSmoothCamera;
