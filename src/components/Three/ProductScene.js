import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Float, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import FloatingParticles from '../../three/FloatingParticles';

const ProductImage = ({ imageUrl, mouse }) => {
  const meshRef = useRef();
  const texture = useTexture(imageUrl);
  const { viewport } = useThree();

  useFrame(() => {
    if (!meshRef.current || !mouse?.current) return;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      mouse.current.x * 0.3,
      0.05
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      -mouse.current.y * 0.15,
      0.05
    );
  });

  const scale = Math.min(viewport.width / 3, 2.2);

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh ref={meshRef} scale={scale}>
        <planeGeometry args={[1.8, 1.8]} />
        <meshStandardMaterial map={texture} roughness={0.4} metalness={0.05} />
      </mesh>
    </Float>
  );
};

const ProductScene = ({ imageUrl, mouseRef }) => {
  if (!imageUrl) return null;

  return (
    <div className="w-full h-full min-h-[400px] rounded-3xl overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} color="#F7F3EC" />
          <directionalLight position={[3, 4, 5]} intensity={0.9} color="#FFF8F0" />
          <pointLight position={[-2, 1, 2]} intensity={0.4} color="#D4B483" />
          <ProductImage imageUrl={imageUrl} mouse={mouseRef} />
          <FloatingParticles count={30} />
          <ContactShadows position={[0, -1.2, 0]} opacity={0.35} scale={8} blur={2.5} />
          <Environment preset="apartment" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ProductScene;
