import { useEffect, useRef } from 'react';
import './Cursor.css';

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const mouse   = useRef({ x: -200, y: -200 });
  const ring    = useRef({ x: -200, y: -200 });
  const raf     = useRef(null);
  const hover   = useRef(false);

  useEffect(() => {
    if ('ontouchstart' in window || window.matchMedia('(pointer: coarse)').matches) return;

    const dot  = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    // Track raw mouse — no processing, just store
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    // Single RAF loop — dot snaps, ring has slight ease
    const LERP = 0.28; // tighter = faster follow
    const tick = () => {
      // Dot: direct, zero lag
      dot.style.left = mouse.current.x + 'px';
      dot.style.top  = mouse.current.y + 'px';

      // Ring: lerp — tight but visible trail
      ring.current.x += (mouse.current.x - ring.current.x) * LERP;
      ring.current.y += (mouse.current.y - ring.current.y) * LERP;
      ringEl.style.left = ring.current.x + 'px';
      ringEl.style.top  = ring.current.y + 'px';

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    // Hover states — re-query so newly added elements work
    const setHover = (val) => {
      hover.current = val;
      dot.classList.toggle('cursor-dot--hover', val);
      ringEl.classList.toggle('cursor-ring--hover', val);
    };

    const onEnter = () => setHover(true);
    const onLeave = () => setHover(false);

    const bindHover = () => {
      document.querySelectorAll('a,button,input,[role="button"]').forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    bindHover();

    // Click pulse
    const onClick = () => {
      dot.classList.add('cursor-dot--click');
      setTimeout(() => dot.classList.remove('cursor-dot--click'), 300);
    };
    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
