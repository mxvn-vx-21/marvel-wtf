import { useEffect, useRef, useState } from 'react';
import './Hero.css';

/* Original SVG character — hooded cloaked figure, pure CSS/SVG */
function CharacterSilhouette() {
  return (
    <div className="character-wrap" aria-hidden="true">
      <div className="character-glow-bg" />
      <svg
        className="character-svg"
        viewBox="0 0 320 480"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#cc0000" stopOpacity="1"/>
            <stop offset="60%" stopColor="#cc0000" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#cc0000" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="bodyGrad" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#1a1a2e"/>
            <stop offset="100%" stopColor="#050507"/>
          </radialGradient>
          <linearGradient id="capeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0d0d20"/>
            <stop offset="100%" stopColor="#050507"/>
          </linearGradient>
          <filter id="glow-eye">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="body-shadow">
            <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="#cc0000" floodOpacity="0.15"/>
          </filter>
          <clipPath id="char-clip">
            <rect x="0" y="0" width="320" height="480"/>
          </clipPath>
        </defs>

        {/* Atmospheric floor glow */}
        <ellipse cx="160" cy="460" rx="100" ry="18" fill="rgba(74,158,255,0.08)" />
        <ellipse cx="160" cy="460" rx="60" ry="8" fill="rgba(204,0,0,0.1)" />

        {/* Cape — wide flowing behind the figure */}
        <path
          d="M60 160 Q30 280 20 420 Q50 400 80 390 Q100 480 160 480 Q220 480 240 390 Q270 400 300 420 Q290 280 260 160 Q220 200 160 195 Q100 200 60 160Z"
          fill="url(#capeGrad)"
          filter="url(#body-shadow)"
        />
        {/* Cape inner fold shadow */}
        <path
          d="M100 200 Q120 350 130 480 M220 200 Q200 350 190 480"
          stroke="rgba(0,0,0,0.6)" strokeWidth="1.5" strokeLinecap="round"
        />

        {/* Body torso */}
        <path
          d="M110 170 L110 300 Q110 320 160 325 Q210 320 210 300 L210 170 Q185 180 160 180 Q135 180 110 170Z"
          fill="url(#bodyGrad)"
        />

        {/* Chest armor subtle lines */}
        <path d="M140 200 L160 215 L180 200" stroke="rgba(204,0,0,0.25)" strokeWidth="1" fill="none"/>
        <path d="M145 220 L160 232 L175 220" stroke="rgba(204,0,0,0.18)" strokeWidth="0.8" fill="none"/>
        <line x1="160" y1="215" x2="160" y2="290" stroke="rgba(204,0,0,0.12)" strokeWidth="1"/>

        {/* Neck */}
        <rect x="148" y="155" width="24" height="22" rx="4" fill="#0d0d18"/>

        {/* Shoulders */}
        <ellipse cx="108" cy="175" rx="22" ry="12" fill="#0e0e1c" transform="rotate(-15 108 175)"/>
        <ellipse cx="212" cy="175" rx="22" ry="12" fill="#0e0e1c" transform="rotate(15 212 175)"/>

        {/* Hood — large dramatic */}
        <path
          d="M80 130 Q75 80 100 55 Q130 25 160 22 Q190 25 220 55 Q245 80 240 130 Q220 145 160 150 Q100 145 80 130Z"
          fill="#0a0a16"
        />
        {/* Hood shadow inner */}
        <path
          d="M95 130 Q92 90 115 68 Q135 50 160 48 Q185 50 205 68 Q228 90 225 130 Q205 140 160 144 Q115 140 95 130Z"
          fill="#07070f"
        />
        {/* Hood deep shadow — face area mostly dark */}
        <path
          d="M105 125 Q103 95 122 78 Q138 62 160 60 Q182 62 198 78 Q217 95 215 125 Q200 135 160 138 Q120 135 105 125Z"
          fill="#050508"
        />

        {/* EYES — glowing electric blue */}
        <g filter="url(#glow-eye)">
          {/* Left eye */}
          <ellipse cx="137" cy="105" rx="9" ry="5" fill="url(#eyeGlow)" className="eye eye-left"/>
          <ellipse cx="137" cy="105" rx="5" ry="3" fill="#ff6666" className="eye eye-left"/>
          <ellipse cx="137" cy="105" rx="2.5" ry="1.5" fill="#ffffff" className="eye eye-left"/>
          {/* Right eye */}
          <ellipse cx="183" cy="105" rx="9" ry="5" fill="url(#eyeGlow)" className="eye eye-right"/>
          <ellipse cx="183" cy="105" rx="5" ry="3" fill="#ff6666" className="eye eye-right"/>
          <ellipse cx="183" cy="105" rx="2.5" ry="1.5" fill="#ffffff" className="eye eye-right"/>
        </g>

        {/* Mask / lower face cover */}
        <path
          d="M118 112 Q130 120 160 122 Q190 120 202 112 Q210 130 200 140 Q185 148 160 150 Q135 148 120 140 Q110 130 118 112Z"
          fill="#060610"
        />
        {/* Mask detail line */}
        <line x1="160" y1="122" x2="160" y2="148" stroke="rgba(204,0,0,0.2)" strokeWidth="0.8"/>

        {/* Arms */}
        <path d="M110 178 Q85 200 78 250 Q82 255 92 252 Q105 215 118 190Z" fill="#0d0d18"/>
        <path d="M210 178 Q235 200 242 250 Q238 255 228 252 Q215 215 202 190Z" fill="#0d0d18"/>

        {/* Gauntlets / gloved hands */}
        <path d="M78 250 Q70 270 74 285 Q82 290 94 282 Q96 265 92 252Z" fill="#0a0a16"/>
        <path d="M242 250 Q250 270 246 285 Q238 290 226 282 Q224 265 228 252Z" fill="#0a0a16"/>

        {/* Glove glow accent */}
        <ellipse cx="82" cy="278" rx="6" ry="8" fill="rgba(204,0,0,0.25)" className="gauntlet-glow"/>
        <ellipse cx="238" cy="278" rx="6" ry="8" fill="rgba(204,0,0,0.25)" className="gauntlet-glow"/>

        {/* Comic halftone shadow under figure */}
        <ellipse cx="160" cy="460" rx="120" ry="16" fill="rgba(0,0,0,0.5)"/>
      </svg>

      {/* Scan line effect over character */}
      <div className="character-scanlines" />
    </div>
  );
}

export default function Hero({ onWaitlistClick }) {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    // Stagger entrance
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`hero ${visible ? 'hero--visible' : ''}`} ref={heroRef}>
      <div className="hero-inner">

        {/* Left column — copy */}
        <div className="hero-copy">
          {/* Status pill */}
          <div className="hero-status">
            <span className="status-dot" />
            <span className="status-text">TRANSMISSION // INCOMING</span>
          </div>

          {/* Main title */}
          <h1 className="hero-title">
            <span className="title-main">MARVEL</span>
            <span className="title-dot">.</span>
            <span className="title-wtf">WTF</span>
          </h1>

          {/* Tagline */}
          <p className="hero-tagline">BECOME THE CHARACTER.</p>

          {/* Description */}
          <p className="hero-desc">
            A new way to build your identity on the internet.<br/>
            Profiles, themes, stories, and more —
          </p>
          <p className="hero-desc hero-desc--accent">coming soon.</p>

          {/* CTAs */}
          <div className="hero-ctas">
            <button
              className="btn btn--primary"
              onClick={onWaitlistClick}
              aria-label="Join the waitlist"
            >
              <span className="btn-text">JOIN THE WAITLIST</span>
              <span className="btn-glow" aria-hidden="true" />
            </button>
            <a
              href="#features"
              className="btn btn--ghost"
              aria-label="Enter the HQ — learn more"
            >
              ENTER THE HQ
            </a>
          </div>

          {/* Comic metadata strip */}
          <div className="hero-metadata">
            <span className="meta-item">ISSUE 001</span>
            <span className="meta-sep">·</span>
            <span className="meta-item">CLASSIFIED</span>
            <span className="meta-sep">·</span>
            <span className="meta-item">TRANSMISSION ACTIVE</span>
          </div>
        </div>

        {/* Right column — character */}
        <div className="hero-visual">
          <CharacterSilhouette />
          <div className="visual-label visual-label--top">
            <span>SUBJECT: UNKNOWN</span>
          </div>
          <div className="visual-label visual-label--bottom">
            <span>ORIGIN: CLASSIFIED</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line" />
        <span className="scroll-text">SCROLL</span>
      </div>
    </section>
  );
}
