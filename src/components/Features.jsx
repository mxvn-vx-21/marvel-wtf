import './Features.css';

const ITEMS = [
  {
    code: 'SYS-01',
    title: 'IDENTITY FORGE',
    desc: 'Build a profile that looks nothing like everyone else\'s. Choose your archetype. Define your aesthetic.',
    icon: '◈',
  },
  {
    code: 'SYS-02',
    title: 'COMIC VAULT',
    desc: 'Premium themes inspired by comic aesthetics, cosmic horror, vigilante tech, and more.',
    icon: '◉',
  },
  {
    code: 'SYS-03',
    title: 'ORIGIN STORY',
    desc: 'Tell your story your way. Integrated bio, timeline, and lore builder — because you have a backstory.',
    icon: '◎',
  },
  {
    code: 'SYS-04',
    title: 'POWER STATS',
    desc: 'Analytics that actually look good. Profile views, link clicks, follower growth — rendered like a mission briefing.',
    icon: '⬡',
  },
];

export default function Features() {
  return (
    <section className="features-section" id="features" aria-labelledby="features-heading">
      <div className="features-inner">

        <div className="features-header">
          <span className="features-eyebrow">INCOMING SYSTEMS</span>
          <h2 className="features-heading" id="features-heading">
            YOUR INTERNET.<br/>YOUR RULES.
          </h2>
          <p className="features-sub">
            MARVEL.WTF isn't a link-in-bio. It's a universe.
          </p>
        </div>

        <div className="features-grid">
          {ITEMS.map((item) => (
            <article className="feature-card" key={item.code}>
              <div className="feature-top">
                <span className="feature-code">{item.code}</span>
                <span className="feature-icon" aria-hidden="true">{item.icon}</span>
              </div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
              <div className="feature-border" aria-hidden="true"/>
              <div className="feature-corner feature-corner--bl" aria-hidden="true"/>
            </article>
          ))}
        </div>

        <div className="features-classified" aria-hidden="true">
          <div className="classified-line"/>
          <span className="classified-text">MORE SYSTEMS: CLASSIFIED</span>
          <div className="classified-line"/>
        </div>
      </div>
    </section>
  );
}
