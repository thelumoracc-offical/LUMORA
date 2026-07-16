import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, registerGsap } from '../animations/registerGsap';
import { useReducedMotion } from './useReducedMotion';
import { isLowPowerDevice } from './useLowPower';
import { updateScrollState } from '../utils/scrollStore';
import { setLenisInstance } from '../utils/scrollLock';

export const useSmoothScroll = (enabled = true) => {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled || reducedMotion || isLowPowerDevice()) return undefined;

    registerGsap();

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1,
    });

    setLenisInstance(lenis);

    lenis.on('scroll', () => {
      updateScrollState();
      ScrollTrigger.update();
    });

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, [enabled, reducedMotion]);
};
