import { useEffect, useRef } from 'react';

export function useScrollReveal(containerRef) {
  const observerRef = useRef(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const els = root.querySelectorAll('[data-reveal]');

    els.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(44px)';
      el.style.transition =
        'opacity .9s cubic-bezier(.2,.6,.2,1), transform .9s cubic-bezier(.2,.6,.2,1)';
      el.style.transitionDelay =
        (parseInt(el.dataset.reveal, 10) || 0) + 'ms';
    });

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';

          // animate skill bars
          el.querySelectorAll('[data-bar]').forEach((b) => {
            b.style.transition = 'width 1.4s cubic-bezier(.2,.6,.2,1) .2s';
            b.style.width = b.dataset.bar + '%';
          });

          // animate counters
          el.querySelectorAll('[data-count]').forEach((c) => {
            if (c.dataset.done) return;
            c.dataset.done = '1';
            const target = parseInt(c.dataset.count, 10) || 0;
            const t0 = performance.now();
            const tick = (t) => {
              const p = Math.min(1, (t - t0) / 1400);
              c.textContent = Math.round(
                target * (1 - Math.pow(1 - p, 3))
              );
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });

          observerRef.current.unobserve(el);
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [containerRef]);
}
