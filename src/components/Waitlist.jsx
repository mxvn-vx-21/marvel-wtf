import { useState, useRef, forwardRef } from 'react';
import './Waitlist.css';

// ═══════════════════════════════════════
// CONFIG — replace with your API endpoint
// ═══════════════════════════════════════
const WAITLIST_ENDPOINT = "https://app.loops.so/api/newsletter-form/cmt46lxqh16370jxm1c3ot4d2"; // e.g. "https://api.marvel.wtf/waitlist"
// ═══════════════════════════════════════

const Waitlist = forwardRef(function Waitlist(_, ref) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  function validate(e) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate(email)) {
      setError('ENTER A VALID EMAIL ADDRESS.');
      return;
    }
    setError('');
    setStatus('loading');

    try {
      if (WAITLIST_ENDPOINT) {
        const res = await fetch(WAITLIST_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error('Server error');
      } else {
        // No backend connected — simulate success for frontend demo
        await new Promise(r => setTimeout(r, 900));
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setError('CONNECTION FAILED. TRY AGAIN.');
    }
  }

  return (
    <section
      className="waitlist-section"
      id="waitlist"
      ref={ref}
      aria-labelledby="waitlist-heading"
    >
      <div className="waitlist-inner">

        {/* Deco elements */}
        <div className="wl-corner wl-corner--tl" aria-hidden="true"/>
        <div className="wl-corner wl-corner--tr" aria-hidden="true"/>
        <div className="wl-corner wl-corner--bl" aria-hidden="true"/>
        <div className="wl-corner wl-corner--br" aria-hidden="true"/>

        <div className="wl-eyebrow">
          <span className="wl-badge">PRIORITY ACCESS</span>
        </div>

        {status === 'success' ? (
          <div className="wl-success" role="status" aria-live="assertive">
            <div className="success-icon" aria-hidden="true">✓</div>
            <h2 className="success-title">YOU'RE ON THE LIST.</h2>
            <p className="success-sub">Transmission received. We'll contact you before launch.</p>
            <div className="success-meta">
              <span>QUEUE POSITION: EARLY ACCESS</span>
              <span>//</span>
              <span>STATUS: CONFIRMED</span>
            </div>
          </div>
        ) : (
          <>
            <h2 className="wl-heading" id="waitlist-heading">
              GET ACCESS BEFORE<br/>EVERYONE ELSE.
            </h2>
            <p className="wl-sub">
              Join the first wave. Shape the platform.
            </p>

            <form className="wl-form" onSubmit={handleSubmit} noValidate>
              <div className="wl-input-wrap">
                <label htmlFor="wl-email" className="sr-only">Email address</label>
                <input
                  ref={inputRef}
                  id="wl-email"
                  type="email"
                  className={`wl-input ${error ? 'wl-input--error' : ''}`}
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  disabled={status === 'loading'}
                  autoComplete="email"
                  aria-describedby={error ? 'wl-error' : undefined}
                  aria-required="true"
                />
                {error && (
                  <p className="wl-error" id="wl-error" role="alert">{error}</p>
                )}
              </div>

              <button
                type="submit"
                className={`btn btn--primary wl-btn ${status === 'loading' ? 'wl-btn--loading' : ''}`}
                disabled={status === 'loading'}
                aria-busy={status === 'loading'}
              >
                {status === 'loading' ? (
                  <span className="wl-spinner" aria-label="Submitting…">
                    <span/><span/><span/>
                  </span>
                ) : (
                  <>
                    <span className="btn-text">JOIN THE WAITLIST</span>
                    <span className="btn-glow" aria-hidden="true"/>
                  </>
                )}
              </button>
            </form>

            <p className="wl-privacy">
              No spam. No data selling. Just early access.
            </p>
          </>
        )}
      </div>

      {/* Side metadata */}
      <div className="wl-side-meta" aria-hidden="true">
        <span className="wl-meta-text">WAITLIST OPEN</span>
        <span className="wl-meta-dot" />
      </div>
    </section>
  );
});

export default Waitlist;
