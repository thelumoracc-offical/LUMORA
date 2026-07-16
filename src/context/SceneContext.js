import { createContext, useContext, useRef, useEffect } from 'react';
import { scrollState, updateScrollState } from '../utils/scrollStore';

const SceneContext = createContext(null);

export const SceneProvider = ({ children }) => {
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(scrollState);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => updateScrollState();

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollState();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <SceneContext.Provider value={{ mouseRef, scrollRef }}>
      {children}
    </SceneContext.Provider>
  );
};

export const useScene = () => {
  const ctx = useContext(SceneContext);
  if (!ctx) {
    return {
      mouseRef: { current: { x: 0, y: 0 } },
      scrollRef: { current: { progress: 0, y: 0 } },
    };
  }
  return ctx;
};

export default SceneProvider;
