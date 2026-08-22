import { useRef, useState } from 'react';
import ComicBackground from './components/ComicBackground';
import Cursor          from './components/Cursor';
import Ticker          from './components/Ticker';
import LoadingScreen   from './components/LoadingScreen';
import StarGate        from './components/StarGate';
import Hero            from './components/Hero';
import Countdown       from './components/Countdown';
import Features        from './components/Features';
import Waitlist        from './components/Waitlist';
import Footer          from './components/Footer';
import './styles/globals.css';
import './App.css';

export default function App() {
  const waitlistRef = useRef(null);
  const [loaded, setLoaded]       = useState(false); // loader finished
  const [unlocked, setUnlocked]   = useState(false); // stargate passed

  function scrollToWaitlist() {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      waitlistRef.current?.querySelector('input')?.focus();
    }, 600);
  }

  return (
    <>
      <Cursor />

      {/* Loading screen — first thing user sees */}
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}

      {/* Star gate — shown after load, before content */}
      {loaded && !unlocked && <StarGate onUnlocked={() => setUnlocked(true)} />}

      {/* Main site — rendered but invisible until unlocked */}
      <div className={`page-wrap ${unlocked ? 'page-wrap--visible' : 'page-wrap--hidden'}`}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Ticker />
        <ComicBackground />

        <main id="main-content">
          <Hero onWaitlistClick={scrollToWaitlist} />
          <Countdown />
          <Features />
          <Waitlist ref={waitlistRef} />
        </main>

        <Footer />
      </div>
    </>
  );
}
