import { useScrollReveal } from '../hooks/useScrollAnimations';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ScrollReveal = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}) => {
  const ref = useScrollReveal({ direction, delay, once });
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`scroll-reveal preserve-3d ${className}`}>
      {children}
    </div>
  );
};

export default ScrollReveal;
