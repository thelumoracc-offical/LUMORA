import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, registerGsap } from '../animations/registerGsap';
import { EASE, DURATION } from '../animations/easing';
import { useReducedMotion } from './useReducedMotion';

const REVEAL_PRESETS = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
  scale: { scale: 0.96, y: 20 },
  depth: { y: 50, opacity: 0 },
};

const DESKTOP_3D_PRESETS = {
  up: { y: 60, x: 0, rotateX: 8, z: -40 },
  down: { y: -60, x: 0, rotateX: -8, z: -40 },
  left: { x: 60, y: 0, rotateY: -8, z: -40 },
  right: { x: -60, y: 0, rotateY: 8, z: -40 },
  scale: { scale: 0.92, y: 30, z: -60 },
  depth: { y: 80, z: -120, rotateX: 12, opacity: 0 },
};

const isMobileViewport = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

export const useScrollReveal = ({
  direction = 'up',
  delay = 0,
  once = true,
  duration = DURATION.reveal,
} = {}) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (reducedMotion) {
        gsap.set(el, { opacity: 1, clearProps: 'all' });
        return;
      }

      registerGsap();
      const mobile = isMobileViewport();
      const effectiveDirection =
        mobile && (direction === 'left' || direction === 'right') ? 'up' : direction;
      const preset = mobile
        ? REVEAL_PRESETS[effectiveDirection] || REVEAL_PRESETS.up
        : DESKTOP_3D_PRESETS[direction] || DESKTOP_3D_PRESETS.up;

      if (mobile) {
        gsap.set(el, { opacity: 0, ...preset });
        gsap.to(el, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: duration * 0.85,
          delay,
          ease: EASE.luxury,
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
            once,
          },
        });
        return;
      }

      gsap.set(el, {
        opacity: 0,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
        ...preset,
      });

      gsap.fromTo(
        el,
        { opacity: 0, ...preset },
        {
          opacity: 1,
          x: 0,
          y: 0,
          z: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          duration,
          delay,
          ease: EASE.luxury,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
            once,
          },
        }
      );
    },
    { scope: ref, dependencies: [direction, delay, once, duration, reducedMotion] }
  );

  return ref;
};

export const useScrollBatchReveal = (selector = '[data-reveal]', stagger = 0.12) => {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || reducedMotion) return;

      registerGsap();

      ScrollTrigger.batch(selector, {
        scope: container,
        start: 'top 90%',
        once: true,
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { opacity: 0, y: 50, z: -30, rotateX: 6 },
            {
              opacity: 1,
              y: 0,
              z: 0,
              rotateX: 0,
              duration: DURATION.reveal,
              stagger,
              ease: EASE.luxury,
            }
          );
        },
      });
    },
    { scope: containerRef, dependencies: [selector, stagger, reducedMotion] }
  );

  return containerRef;
};
