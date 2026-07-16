import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';
import { testimonials } from '../../data/testimonials';
import ScrollReveal from '../ScrollReveal';

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section data-nav-theme="surface" className="section-padding overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="label-dark">Testimonials</span>
          <h2 className="heading-dark mt-4">Loved By Our Customers</h2>
        </ScrollReveal>

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="card-dark p-10 md:p-14 text-center"
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-lumora-gold/30"
              />
              <div className="flex justify-center gap-1 mt-4 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} className="w-4 h-4 text-lumora-gold" />
                ))}
              </div>
              <p className="font-serif text-xl md:text-2xl text-lumora-cream leading-relaxed italic">
                &ldquo;{t.review}&rdquo;
              </p>
              <div className="mt-8">
                <p className="font-medium text-lumora-cream">{t.name}</p>
                <p className="text-sm text-lumora-muted">{t.location}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-lumora-cream/15 flex items-center justify-center hover:bg-lumora-cream/10 transition-colors text-lumora-cream"
              aria-label="Previous testimonial"
            >
              <HiOutlineChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-lumora-gold w-6' : 'bg-lumora-cream/20'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-lumora-cream/15 flex items-center justify-center hover:bg-lumora-cream/10 transition-colors text-lumora-cream"
              aria-label="Next testimonial"
            >
              <HiOutlineChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
