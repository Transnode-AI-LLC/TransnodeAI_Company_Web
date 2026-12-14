import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  'main > section:not(:first-child)',
  '.page-shell > *',
  'main .grid > .startup-card',
  'main .grid > [class*="rounded-2xl"]',
  'main .grid > [class*="rounded-3xl"]',
].join(',');

const SURFACE_SELECTOR = [
  'main .startup-card',
  'main [class*="rounded-2xl"][class*="border"]',
  'main [class*="rounded-3xl"][class*="border"]',
].join(',');

const MotionOrchestrator: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const surfaces = Array.from(document.querySelectorAll<HTMLElement>(SURFACE_SELECTOR));

    surfaces.forEach((surface) => surface.classList.add('motion-surface'));

    if (reduceMotion) {
      revealElements.forEach((element) => element.classList.add('motion-visible'));
      return;
    }

    revealElements.forEach((element, index) => {
      element.classList.add('motion-reveal');
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).classList.add('motion-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    revealElements.forEach((element) => observer.observe(element));

    const pointerCleanups = surfaces.map((surface) => {
      const handlePointerMove = (event: PointerEvent) => {
        const bounds = surface.getBoundingClientRect();
        surface.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        surface.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      };

      surface.addEventListener('pointermove', handlePointerMove);
      return () => surface.removeEventListener('pointermove', handlePointerMove);
    });

    return () => {
      observer.disconnect();
      pointerCleanups.forEach((cleanup) => cleanup());
    };
  }, [location.pathname]);

  return null;
};

export default MotionOrchestrator;
