import { useEffect, useRef, useState } from 'react';
import './StarGate.css';

// 5-point star path — generates the outline points
function starPoints(cx, cy, outerR, innerR, numPoints = 5) {
  const pts = [];
  for (let i = 0; i < numPoints * 2; i++) {
    const angle = (i * Math.PI) / numPoints - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return pts;
}

// Build SVG path string from points
function buildPath(pts) {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ') + ' Z';
}

export default function StarGate({ onUnlocked }) {
  const [progress, setProgress] = useState(0); // 0→1
  const [unlocked, setUnlocked] = useState(false);
  const [exiting, setExiting]   = useState(false);
  const [hidden, setHidden]     = useState(false);
  const pathRef     = useRef(null);
  const totalLength = useRef(0);
  const accumRef    = useRef(0);
  const lastYRef    = useRef(null);
  const lockedRef   = useRef(true);

  // SVG constants
  const SIZE = 260;
  const CX = SIZE / 2, CY = SIZE / 2;
  const OUTER = 110, INNER = 44;
  const pts = starPoints(CX, CY, OUTER, INNER);
  const pathD = buildPath(pts);

  // Get path total length after mount
  useEffect(() => {
    if (pathRef.current) {
      totalLength.current = pathRef.current.getTotalLength();
    }
    // Lock scroll
    document.body.classList.add('scroll-locked');

    return () => {
      document.body.classList.remove('scroll-locked');
    };
  }, []);

  // Wheel handler — fills star
  useEffect(() => {
    if (unlocked) return;

    const SENSITIVITY = 0.0035; // how fast scroll fills star

    const onWheel = (e) => {
      if (!lockedRef.current) return;
      e.preventDefault();

      const delta = e.deltaY || e.wheelDelta || 0;
      accumRef.current = Math.min(1, Math.max(0, accumRef.current + delta * SENSITIVITY));
      setProgress(accumRef.current);

      if (accumRef.current >= 1) {
        lockedRef.current = false;
        setUnlocked(true);
        setExiting(true);
        document.body.classList.remove('scroll-locked');
        setTimeout(() => {
          setHidden(true);
          onUnlocked?.();
        }, 900);
      }
    };

    // Touch support
    const onTouchStart = (e) => {
      lastYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!lockedRef.current) return;
      e.preventDefault();
      const dy = lastYRef.current - e.touches[0].clientY;
      lastYRef.current = e.touches[0].clientY;
      accumRef.current = Math.min(1, Math.max(0, accumRef.current + dy * SENSITIVITY * 10));
      setProgress(accumRef.current);
      if (accumRef.current >= 1) {
        lockedRef.current = false;
        setUnlocked(true);
        setExiting(true);
        document.body.classList.remove('scroll-locked');
        setTimeout(() => { setHidden(true); onUnlocked?.(); }, 900);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [unlocked, onUnlocked]);

  if (hidden) return null;

  const len = totalLength.current || 600;
  // dashoffset goes from len (empty) to 0 (full)
  const dashOffset = len * (1 - progress);
  const pct = Math.round(progress * 100);

  return (
    <div className={`stargate ${exiting ? 'stargate--exit' : ''}`} aria-hidden="true">
      {/* Ambient background */}
      <div className="sg-bg" />

      <div className="sg-content">
        {/* Instruction */}
        <p className="sg-hint" style={{ opacity: unlocked ? 0 : 1 }}>
          {pct < 100 ? 'SCROLL TO CONTINUE' : 'RELEASING…'}
        </p>

        {/* Star SVG */}
        <div className="sg-star-wrap">
          {/* Background dim star */}
          <svg className="sg-svg" viewBox={`0 0 ${SIZE} ${SIZE}`}>
            <path d={pathD} className="sg-star-bg" />

            {/* Animated fill stroke */}
            <path
              ref={pathRef}
              d={pathD}
              className="sg-star-stroke"
              style={{
                strokeDasharray: len,
                strokeDashoffset: dashOffset,
              }}
            />

            {/* Glow copy — same but blurred via filter */}
            <path
              d={pathD}
              className="sg-star-glow"
              style={{
                strokeDasharray: len,
                strokeDashoffset: dashOffset,
              }}
            />

            {/* Center fill — fades in as star completes */}
            <path
              d={pathD}
              className="sg-star-fill"
              style={{ opacity: Math.max(0, (progress - 0.85) / 0.15) }}
            />
          </svg>

          {/* Percentage */}
          <div className="sg-pct">
            <span className="sg-pct-num">{pct}</span>
            <span className="sg-pct-sym">%</span>
          </div>
        </div>

        {/* Bottom label */}
        <p className="sg-label">MARVEL.WTF</p>
      </div>
    </div>
  );
}
