import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, registerGsap } from '../../animations/registerGsap';
import { EASE, DURATION } from '../../animations/easing';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const RevealText = ({
  children,
  as: Tag = 'span',
  className = '',
  type = 'words',
  delay = 0,
  trigger = true,
}) => {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const text = typeof children === 'string' ? children : null;

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      registerGsap();
      const el = ref.current;

      if (text && type === 'chars') {
        el.innerHTML = text
          .split('')
          .map((char) => `<span class="reveal-char inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');
      } else if (text && type === 'words') {
        el.innerHTML = text
          .split(' ')
          .map((word) => `<span class="reveal-word inline-block overflow-hidden"><span class="reveal-word-inner inline-block">${word}</span></span>`)
          .join(' ');
      }

      const targets =
        type === 'chars'
          ? el.querySelectorAll('.reveal-char')
          : type === 'words'
            ? el.querySelectorAll('.reveal-word-inner')
            : el;

      const fromVars =
        type === 'lines'
          ? { y: '110%', opacity: 0 }
          : { y: 40, opacity: 0, rotateX: 12 };

      const tween = gsap.from(targets, {
        ...fromVars,
        duration: DURATION.reveal,
        delay,
        stagger: type === 'chars' ? 0.025 : 0.08,
        ease: EASE.luxury,
        scrollTrigger: trigger
          ? { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
          : undefined,
      });

      if (!trigger) tween.play();
    },
    { scope: ref, dependencies: [text, type, delay, trigger, reducedMotion] }
  );

  if (text) {
    return <Tag ref={ref} className={className} aria-label={text} />;
  }

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
};

export default RevealText;
