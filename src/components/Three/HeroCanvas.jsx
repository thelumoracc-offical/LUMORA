import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLowPower, getCanvasDpr } from '../../hooks/useLowPower';
import { useCanvasActive } from '../../hooks/useCanvasActive';
import HelixSculpture from './HelixSculpture';
import { HeroParticles } from './Particles';

const HeroCanvas = () => {
  const reducedMotion = useReducedMotion();
  const lowPower = useLowPower();
  const { ref, active } = useCanvasActive('80px');

  if (reducedMotion || lowPower) return null;

  const visible = active && !document.hidden;

  return (
    <div ref={ref} className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
      <Canvas
        camera={{ position: [0.5, 0.2, 5.5], fov: 38 }}
        dpr={getCanvasDpr()}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        frameloop={visible ? 'always' : 'demand'}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.15} color="#F7F3EC" />
          <directionalLight position={[3, 4, 2]} intensity={0.35} color="#FFF0E0" />
          <pointLight position={[1.1, 0, 2]} color="#FF9922" intensity={0.8} distance={8} />
          <HelixSculpture position={[1.1, -0.35, 0]} />
          <HeroParticles />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
