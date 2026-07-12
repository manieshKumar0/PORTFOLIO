import { useEffect } from 'react';

export function useParallax(containerRef) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const els = root.querySelectorAll('[data-parallax]');
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const f = parseFloat(el.dataset.parallax) || 0.05;
        el.style.translate = `0 ${(r.top + r.height / 2 - vh / 2) * -f}px`;
      });

      const y = window.scrollY;
      const heroArt = root.querySelectorAll('[data-hero-art]');
      heroArt.forEach((el) => {
        el.style.translate = `0 ${y * 0.08}px`;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [containerRef]);
}
