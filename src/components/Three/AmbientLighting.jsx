import { useMouseLight } from '../../hooks/useMouseLight';

const AmbientLighting = () => {
  const cursorLightRef = useMouseLight();

  return (
    <>
      <ambientLight intensity={0.12} color="#F7F3EC" />
      <directionalLight position={[5, 8, 5]} intensity={0.35} color="#FFF0E0" castShadow />
      <directionalLight position={[-5, 3, -4]} intensity={0.15} color="#8B5E3C" />
      <pointLight
        ref={cursorLightRef}
        color="#D4A050"
        intensity={1.2}
        distance={14}
        decay={2}
      />
    </>
  );
};

export default AmbientLighting;
