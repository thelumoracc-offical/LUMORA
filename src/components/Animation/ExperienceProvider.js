import { useState, useEffect, lazy, Suspense } from 'react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { ScrollTrigger } from '../../animations/registerGsap';
import SceneProvider from '../../context/SceneContext';
import LoadingScreen from './LoadingScreen';
import PremiumCursor from './PremiumCursor';
import CursorLight from './CursorLight';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLowPower } from '../../hooks/useLowPower';

const BackgroundScene = lazy(() => import('../Three/BackgroundScene'));

const LOADER_KEY = 'lumora-session-loaded';

const ExperienceProvider = ({ children }) => {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !sessionStorage.getItem(LOADER_KEY);
  });
  const reducedMotion = useReducedMotion();
  const lowPower = useLowPower();

  useSmoothScroll(!loading && !lowPower);

  const handleLoadComplete = () => {
    sessionStorage.setItem(LOADER_KEY, '1');
    setLoading(false);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  useEffect(() => {
    if ((reducedMotion || lowPower) && loading) {
      sessionStorage.setItem(LOADER_KEY, '1');
      setLoading(false);
    }
  }, [reducedMotion, lowPower, loading]);

  const show3DBackground = !loading && !reducedMotion && !lowPower;

  return (
    <SceneProvider>
      {show3DBackground && (
        <Suspense fallback={null}>
          <BackgroundScene />
        </Suspense>
      )}
      {!lowPower && <CursorLight />}
      {!loading && !lowPower && <PremiumCursor />}
      {loading && !reducedMotion && !lowPower && (
        <LoadingScreen onComplete={handleLoadComplete} />
      )}
      <div className="relative z-10 pointer-events-none">
        <div className="pointer-events-auto">{children}</div>
      </div>
    </SceneProvider>
  );
};

export default ExperienceProvider;
