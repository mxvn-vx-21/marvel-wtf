import { useState, useEffect } from 'react';
import './Countdown.css';

// ═══════════════════════════════════════
// CONFIG — change this to set your launch
// ═══════════════════════════════════════
const LAUNCH_DATE = "2026-12-25T00:00:00";
// ═══════════════════════════════════════

function getTimeLeft() {
  const diff = new Date(LAUNCH_DATE) - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000)  / 60000),
    seconds: Math.floor((diff % 60000)    / 1000),
  };
}

function Digit({ value, label }) {
  const padded = String(value).padStart(2, '0');
  return (
    <div className="cd-unit">
      <div className="cd-value" aria-live="polite" aria-label={`${value} ${label}`}>
        <span className="cd-num">{padded}</span>
        <div className="cd-glow" aria-hidden="true" />
      </div>
      <span className="cd-label">{label}</span>
    </div>
  );
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="countdown-section" id="countdown" aria-label="Launch countdown">
      <div className="cd-inner">
        <div className="cd-eyebrow">
          <span className="cd-label-top">LAUNCHING IN</span>
          <div className="cd-divider" aria-hidden="true"/>
        </div>

        <div className="cd-grid">
          <Digit value={time.days}    label="DAYS"    />
          <div className="cd-sep" aria-hidden="true">:</div>
          <Digit value={time.hours}   label="HOURS"   />
          <div className="cd-sep" aria-hidden="true">:</div>
          <Digit value={time.minutes} label="MINUTES" />
          <div className="cd-sep" aria-hidden="true">:</div>
          <Digit value={time.seconds} label="SECONDS" />
        </div>

        <div className="cd-footer">
          <span className="cd-meta">TARGET: {new Date(LAUNCH_DATE).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()}</span>
          <span className="cd-meta">// OPERATION IDENTITY</span>
        </div>
      </div>

      {/* Side panel decorations */}
      <div className="cd-panel-deco cd-panel-deco--left" aria-hidden="true">
        <span>COUNTDOWN</span>
        <span>ACTIVE</span>
      </div>
      <div className="cd-panel-deco cd-panel-deco--right" aria-hidden="true">
        <span>STATUS</span>
        <span>ONLINE</span>
      </div>
    </section>
  );
}
