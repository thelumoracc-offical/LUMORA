import { useEffect } from 'react';
import { useReducedMotion, isTouchDevice } from './useReducedMotion';

export const useGlobalMagnetic = (rerenderKey = '') => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isTouchDevice()) return undefined;

    const elements = document.querySelectorAll('.magnetic-btn, .btn-primary, .btn-secondary, .btn-hero-primary, .btn-hero-ghost');
    const cleanups = [];

    elements.forEach((el) => {
      let rafId = 0;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      const tick = () => {
        currentX += (targetX - currentX) * 0.15;
        currentY += (targetY - currentY) * 0.15;
        if (Math.abs(currentX) > 0.01 || Math.abs(currentY) > 0.01) {
          el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
          rafId = requestAnimationFrame(tick);
        } else {
          el.style.transform = '';
          rafId = 0;
        }
      };

      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        targetX = (e.clientX - rect.left - rect.width / 2) * 0.2;
        targetY = (e.clientY - rect.top - rect.height / 2) * 0.2;
        if (!rafId) rafId = requestAnimationFrame(tick);
      };

      const onLeave = () => {
        targetX = 0;
        targetY = 0;
        if (!rafId) rafId = requestAnimationFrame(tick);
      };

      el.addEventListener('mousemove', onMove, { passive: true });
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        cancelAnimationFrame(rafId);
        el.style.transform = '';
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [reducedMotion, rerenderKey]);
};
