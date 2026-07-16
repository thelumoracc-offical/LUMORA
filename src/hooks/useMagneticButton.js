import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/registerGsap';
import { EASE } from '../animations/easing';
import { useReducedMotion, isTouchDevice } from './useReducedMotion';

export const useMagneticButton = (strength = 0.35) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion || isTouchDevice()) return;

      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x * strength,
          y: y * strength,
          rotateX: -y * 0.04,
          rotateY: x * 0.04,
          duration: 0.6,
          ease: EASE.luxury,
          overwrite: 'auto',
        });
      };

      const onLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.8,
          ease: EASE.bounce,
        });
      };

      const onDown = () => {
        gsap.to(el, { scale: 0.96, duration: 0.15, ease: EASE.smooth });
      };

      const onUp = () => {
        gsap.to(el, { scale: 1, duration: 0.4, ease: EASE.bounce });
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      el.addEventListener('mousedown', onDown);
      el.addEventListener('mouseup', onUp);

      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        el.removeEventListener('mousedown', onDown);
        el.removeEventListener('mouseup', onUp);
      };
    },
    { scope: ref, dependencies: [strength, reducedMotion] }
  );

  return ref;
};
