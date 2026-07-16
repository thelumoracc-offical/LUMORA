import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, registerGsap } from '../animations/registerGsap';
import { EASE } from '../animations/easing';
import { useReducedMotion } from './useReducedMotion';

export const useParallax = (speed = 0.3, options = {}) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return;

      registerGsap();

      gsap.to(ref.current, {
        y: () => speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: options.start || 'top bottom',
          end: options.end || 'bottom top',
          scrub: options.scrub ?? 1.2,
        },
      });
    },
    { scope: ref, dependencies: [speed, reducedMotion] }
  );

  return ref;
};

export const useMouseParallax = (intensity = 0.02) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return;

      registerGsap();
      const el = ref.current;

      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * intensity;
        const y = (e.clientY - rect.top - rect.height / 2) * intensity;

        gsap.to(el, {
          x,
          y,
          duration: 1.2,
          ease: EASE.luxury,
          overwrite: 'auto',
        });
      };

      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 1.4, ease: EASE.luxury });
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);

      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    },
    { scope: ref, dependencies: [intensity, reducedMotion] }
  );

  return ref;
};
