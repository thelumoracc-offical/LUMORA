import { useEffect, useRef } from 'react';
import { useReducedMotion, isTouchDevice } from '../../hooks/useReducedMotion';

const PremiumCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isTouchDevice()) return undefined;

    document.body.classList.add('cursor-premium');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let tx = 0;
    let ty = 0;
    let rx = 0;
    let ry = 0;
    let rafId = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };

    const onEnterInteractive = () => {
      ring.style.transform += ' scale(1.6)';
      dot.style.transform += ' scale(0.6)';
    };

    const onLeaveInteractive = () => {
      ring.style.scale = '1';
      dot.style.scale = '1';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    const interactives = document.querySelectorAll('a, button, input, textarea, select, [data-cursor="interactive"]');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive);
      el.addEventListener('mouseleave', onLeaveInteractive);
    });

    return () => {
      document.body.classList.remove('cursor-premium');
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive);
        el.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, [reducedMotion]);

  if (reducedMotion || isTouchDevice()) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="premium-cursor-ring fixed top-0 left-0 w-10 h-10 rounded-full border border-lumora-wood/40 pointer-events-none z-[9999]"
        style={{ willChange: 'transform' }}
        aria-hidden
      />
      <div
        ref={dotRef}
        className="premium-cursor-dot fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-lumora-gold pointer-events-none z-[9999]"
        style={{ willChange: 'transform' }}
        aria-hidden
      />
    </>
  );
};

export default PremiumCursor;
