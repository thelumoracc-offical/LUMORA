const FloatingEnvironment = () => (
  <>
    <fog attach="fog" args={['#14100D', 5, 22]} />
    <color attach="background" args={['#14100D']} />

    {/* Warm ambient glow planes */}
    <mesh position={[3, 1, -10]} scale={[12, 12, 1]}>
      <planeGeometry />
      <meshBasicMaterial color="#D4A050" transparent opacity={0.04} />
    </mesh>
    <mesh position={[0, 0, -14]} scale={[40, 25, 1]}>
      <planeGeometry />
      <meshBasicMaterial color="#1C1612" transparent opacity={0.8} />
    </mesh>
  </>
);

export default FloatingEnvironment;
