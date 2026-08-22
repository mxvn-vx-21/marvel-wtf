import './Ticker.css';

const ITEMS = [
  'MARVEL.WTF', 'BECOME THE CHARACTER', 'IDENTITY PROTOCOL', 'ISSUE 001',
  'COMING SOON', 'CLASSIFIED', 'TRANSMISSION ACTIVE', 'YOUR STORY',
  'MARVEL.WTF', 'BECOME THE CHARACTER', 'IDENTITY PROTOCOL', 'ISSUE 001',
  'COMING SOON', 'CLASSIFIED', 'TRANSMISSION ACTIVE', 'YOUR STORY',
];

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {ITEMS.map((item, i) => (
          <span className="ticker-item" key={i}>
            {item}
            <span className="ticker-sep">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
