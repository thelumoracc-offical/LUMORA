import { useCursorLight } from '../../hooks/useCursorLight';
import { useReducedMotion, isTouchDevice } from '../../hooks/useReducedMotion';

const CursorLight = () => {
  const lightRef = useCursorLight(true);
  const reducedMotion = useReducedMotion();

  if (reducedMotion || isTouchDevice()) return null;

  return (
    <div
      ref={lightRef}
      className="fixed top-0 left-0 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[1]"
      style={{
        background: 'radial-gradient(circle, rgba(212, 180, 131, 0.08) 0%, rgba(212, 180, 131, 0.02) 40%, transparent 70%)',
      }}
      aria-hidden
    />
  );
};

export default CursorLight;
