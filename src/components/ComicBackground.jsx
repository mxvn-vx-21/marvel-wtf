import { useEffect, useRef } from 'react';
import './ComicBackground.css';

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let raf;
    let W, H;
    const particles = [];
    const COUNT = 55;

    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    function rand(a, b) { return a + Math.random() * (b - a); }

    function init() {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: rand(0, W), y: rand(0, H),
          vx: rand(-0.1, 0.1), vy: rand(-0.18, -0.04),
          size: rand(1, 2.2),
          alpha: rand(0.1, 0.45),
          // Red-dominant particles
          color: Math.random() > 0.5 ? '#cc0000' : Math.random() > 0.5 ? '#ff4444' : '#c8a84b',
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = H + 5; p.x = rand(0, W); }
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    }

    resize(); init(); draw();
    window.addEventListener('resize', () => { resize(); init(); });
    return () => { cancelAnimationFrame(raf); };
  }, []);

  return <canvas ref={canvasRef} className="bg-particles" aria-hidden="true" />;
}

export default function ComicBackground() {
  return (
    <div className="comic-bg" aria-hidden="true">
      <div className="bg-radial-1" />
      <div className="bg-radial-2" />
      <div className="bg-grid" />
      <div className="bg-halftone" />
      <div className="bg-noise" />
      <ParticleCanvas />
      <div className="bg-energy-lines">
        <div className="e-line e-line-1" />
        <div className="e-line e-line-2" />
        <div className="e-line e-line-3" />
      </div>
      <div className="panel-corner panel-corner--tl" />
      <div className="panel-corner panel-corner--tr" />
    </div>
  );
}
