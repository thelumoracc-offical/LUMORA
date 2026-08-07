import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';

const ProductImageCarousel = ({ images = [], alt = '', intervalMs = 5000 }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = images.length;
  const goTo = useCallback(
    (next) => {
      if (count <= 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    setIndex(0);
  }, [images]);

  useEffect(() => {
    if (count <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [count, intervalMs, paused, index]);

  if (count === 0) {
    return (
      <div className="aspect-square rounded-3xl bg-lumora-dark-card border border-lumora-cream/10 flex items-center justify-center text-lumora-muted">
        No image
      </div>
    );
  }

  return (
    <div
      className="w-full max-w-full min-w-0 space-y-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full max-w-full min-w-0 aspect-square rounded-2xl sm:rounded-3xl overflow-hidden glass group">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`${alt} — view ${index + 1}`}
            className="w-full h-full max-w-full object-cover"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          />
        </AnimatePresence>

        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgba(212,180,131,0.2) 0%, transparent 60%)',
          }}
        />

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-lumora-dark-surface/80 border border-lumora-cream/15 flex items-center justify-center text-lumora-cream opacity-0 group-hover:opacity-100 hover:border-lumora-gold/40 transition-all"
              aria-label="Previous image"
            >
              <HiOutlineChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-lumora-dark-surface/80 border border-lumora-cream/15 flex items-center justify-center text-lumora-cream opacity-0 group-hover:opacity-100 hover:border-lumora-gold/40 transition-all"
              aria-label="Next image"
            >
              <HiOutlineChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-lumora-gold' : 'w-2 bg-lumora-cream/40 hover:bg-lumora-cream/70'
                  }`}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-1 w-full max-w-full min-w-0 snap-x snap-mandatory">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => goTo(i)}
              className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all snap-start ${
                index === i
                  ? 'border-lumora-gold shadow-glow'
                  : 'border-lumora-cream/10 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageCarousel;
