import { useEffect } from 'react';

export function useMagnet(containerRef) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const magnets = root.querySelectorAll('[data-mag]');

    const handlers = [];

    magnets.forEach((el) => {
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.18;
        const dy = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.translate = `${dx}px ${dy}px`;
      };
      const onLeave = () => {
        el.style.translate = '0 0';
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      handlers.push({ el, onMove, onLeave });
    });

    return () => {
      handlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [containerRef]);
}
