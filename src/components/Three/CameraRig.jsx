import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScene } from '../../context/SceneContext';
import useSmoothCamera from '../../hooks/useSmoothCamera';

const CameraRig = () => {
  useSmoothCamera();
  return null;
};

export const ParallaxGroup = ({ children, depth = 1, speed = 1 }) => {
  const ref = useRef();
  const { mouseRef, scrollRef } = useScene();

  useFrame(() => {
    if (!ref.current) return;
    const s = scrollRef.current.progress;
    const m = mouseRef.current;
    ref.current.position.x = m.x * 0.15 * depth * speed;
    ref.current.position.y = -s * 2 * depth * speed + m.y * 0.1 * depth;
    ref.current.position.z = -depth * 3;
  });

  return <group ref={ref}>{children}</group>;
};

export default CameraRig;
