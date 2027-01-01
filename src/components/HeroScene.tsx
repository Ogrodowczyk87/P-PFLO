import './HeroScene.css';

const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];

export function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="hero-scene__halo" />
      <div className="hero-scene__orbit hero-scene__orbit--outer" />
      <div className="hero-scene__orbit hero-scene__orbit--inner" />
      <div className="hero-scene__grid" />

      {['primary', 'secondary'].map((accent) => (
        <div key={accent} className={`hero-scene__cube hero-scene__cube--${accent}`}>
          {faces.map((face) => (
            <span key={face} className={`hero-scene__face hero-scene__face--${face}`} />
          ))}
        </div>
      ))}

      <div className="hero-scene__badge hero-scene__badge--react">
        <span className="hero-scene__badge-icon">&#123; &#125;</span>
        <span>React <span className="hero-scene__badge-detail">/ TypeScript</span></span>
      </div>
      <div className="hero-scene__badge hero-scene__badge--cloud">
        <span className="hero-scene__badge-icon">☁</span>
        <span>AWS <span className="hero-scene__badge-detail">/ Cloud</span></span>
      </div>
    </div>
  );
}
