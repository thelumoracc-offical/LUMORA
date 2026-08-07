import { useScrollReveal } from '../hooks/useScrollAnimations';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useMediaQuery } from '../hooks/useMediaQuery';

const ScrollReveal = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}) => {
  const ref = useScrollReveal({ direction, delay, once });
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (reducedMotion) {
    return <div className={`w-full min-w-0 ${className}`}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isMobile ? '' : 'preserve-3d'} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
