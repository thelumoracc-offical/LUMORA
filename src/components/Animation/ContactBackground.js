import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/registerGsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ContactBackground = () => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return;

      gsap.utils.toArray('.contact-particle').forEach((particle, i) => {
        gsap.to(particle, {
          y: `random(-20, 20)`,
          x: `random(-15, 15)`,
          duration: 4 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    },
    { scope: ref, dependencies: [reducedMotion] }
  );

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="contact-particle absolute rounded-full bg-lumora-gold/10"
          style={{
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-lumora-gold/5 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-lumora-wood/5 blur-[80px] rounded-full" />
    </div>
  );
};

export default ContactBackground;
