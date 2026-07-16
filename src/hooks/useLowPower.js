import { useState, useEffect } from 'react';

export const isTouchDevice = () => {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export const isLowPowerDevice = () => {
  if (typeof window === 'undefined') return false;
  const mobile = window.matchMedia('(max-width: 768px)').matches;
  const lowCores = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
  return mobile || lowCores || isTouchDevice();
};

export const useLowPower = () => {
  const [lowPower, setLowPower] = useState(() => isLowPowerDevice());

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setLowPower(isLowPowerDevice());
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return lowPower;
};

export const getCanvasDpr = () => {
  if (isLowPowerDevice()) return 1;
  return Math.min(window.devicePixelRatio || 1, 1.25);
};
