import { useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { HiArrowRight } from 'react-icons/hi';
import HeroBackdrop from './HeroBackdrop';
import HeroFeatureBar from './HeroFeatureBar';
import { EASE } from '../../animations/easing';

const HeroCanvas = lazy(() => import('../Three/HeroCanvas'));

const HeroSection = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: EASE.luxury } });
      tl.from('.hero-label', { opacity: 0, y: 20, duration: 0.7, delay: 0.3 })
        .from('.hero-title-line', { opacity: 0, y: 40, duration: 0.9, stagger: 0.15 }, '-=0.4')
        .from('.hero-desc', { opacity: 0, y: 24, duration: 0.8 }, '-=0.5')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.7, stagger: 0.12 }, '-=0.4');
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col overflow-hidden bg-[#0a0806]">
      <HeroBackdrop />

      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      <div className="relative z-10 flex-1 flex items-center pt-28 pb-10 md:pb-14">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-14 w-full">
          <div className="max-w-xl lg:max-w-lg">
            <p className="hero-label text-[11px] tracking-[0.35em] uppercase text-lumora-muted mb-6">
              Natural. Timeless. Yours.
            </p>

            <h1 className="hero-headline mb-6">
              <span className="hero-title-line block font-serif text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] text-lumora-cream leading-[1.12] font-normal">
                Illuminate Your Space
              </span>
              <span className="hero-title-line block font-script text-[3.5rem] sm:text-6xl lg:text-7xl text-lumora-gold-light mt-4 sm:mt-5 ml-0 leading-none">
                Naturally
              </span>
            </h1>

            <p className="hero-desc text-lumora-muted/90 text-sm sm:text-[15px] leading-relaxed max-w-sm mb-8">
              Handcrafted wooden lamps designed to bring warmth, elegance, and timeless beauty into your home.
            </p>

            <div className="hero-cta flex flex-col sm:flex-row gap-3">
              <Link to="/shop" className="btn-primary magnetic-btn w-[17.5rem] max-w-full justify-center" data-cursor="interactive">
                Shop Collection
                <HiArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="btn-secondary magnetic-btn w-[17.5rem] max-w-full justify-center" data-cursor="interactive">
                Explore Craftsmanship
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-auto">
        <HeroFeatureBar />
      </div>
    </section>
  );
};

export default HeroSection;
