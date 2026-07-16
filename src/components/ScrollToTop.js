import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../animations/registerGsap';
import { scrollToTop } from '../utils/scrollLock';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
};

export default ScrollToTop;
