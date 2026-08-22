import { useEffect, useRef, useState } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase]       = useState('loading'); // loading | done | hidden
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const rafRef   = useRef(null);
  const startRef = useRef(null);

  // Simulated load progress — 0→100 over ~3.5s
  useEffect(() => {
    startRef.current = performance.now();
    const DURATION = 3500;

    const tick = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(Math.floor(pct));
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase('done');
        setTimeout(() => {
          setPhase('hidden');
          onDone?.();
        }, 900);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    // Try to play audio/video (may be blocked by browser autoplay policy)
    videoRef.current?.play().catch(() => {});
    audioRef.current?.play().catch(() => {});

    return () => cancelAnimationFrame(rafRef.current);
  }, [onDone]);

  if (phase === 'hidden') return null;

  return (
    <div className={`loader ${phase === 'done' ? 'loader--exit' : ''}`} aria-hidden="true">
      {/* Background video */}
      <video
        ref={videoRef}
        className="loader-video"
        src="/bgv.mp4"
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Audio */}
      <audio ref={audioRef} src="/bgm.mp3" loop preload="auto" />

      {/* Overlay */}
      <div className="loader-overlay" />

      {/* Content */}
      <div className="loader-content">
        {/* Logo */}
        <div className="loader-logo">
          <span className="loader-logo-main">MARVEL</span>
          <span className="loader-logo-dot">.</span>
          <span className="loader-logo-wtf">WTF</span>
        </div>

        <p className="loader-tagline">INITIALIZING IDENTITY PROTOCOL</p>

        {/* Progress bar */}
        <div className="loader-bar-wrap">
          <div className="loader-bar" style={{ width: `${progress}%` }} />
        </div>

        <div className="loader-meta">
          <span>LOADING SYSTEMS</span>
          <span className="loader-pct">{progress}%</span>
        </div>

        {/* Comic scan lines */}
        <div className="loader-scanlines" />
      </div>

      {/* Corner deco */}
      <div className="loader-corner loader-corner--tl" />
      <div className="loader-corner loader-corner--tr" />
      <div className="loader-corner loader-corner--bl" />
      <div className="loader-corner loader-corner--br" />
    </div>
  );
}
