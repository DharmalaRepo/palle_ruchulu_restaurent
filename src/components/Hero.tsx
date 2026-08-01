import { useEffect, useState } from 'react';
import config from '../config';
import heroTeluguLogo from '../images/image.png';
import heroSymbol from '../images/symbol.jpg';

function Hero() {
  const { hero } = config;
  const [activeCard, setActiveCard] = useState<null | typeof hero.cards[number]>(null);

  useEffect(() => {
    if (!activeCard) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCard(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCard]);

  return (
    <section id="hero" className="section hero">
      <div className="hero-copy">
        <small>{hero.eyebrow}</small>
        <div className="hero-title-wrap">
          <h1 className="hero-title" aria-label={hero.title}>
            <span className="sr-only">{hero.title}</span>
            <div className="hero-title-images">
              <img
                className="hero-title-image hero-title-image-symbol"
                src={heroSymbol}
                alt=""
              />
              <img
                className="hero-title-image hero-title-image-main"
                src={heroTeluguLogo}
                alt=""
              />
              <img
                className="hero-title-image hero-title-image-symbol"
                src={heroSymbol}
                alt=""
              />
            </div>
          </h1>
        </div>
        <p>{hero.description}</p>
        <div className="hero-actions">
          <a className="button-primary" href={hero.primaryAction.href}>{hero.primaryAction.label}</a>
          <a className="button-secondary" href={hero.secondaryAction.href}>{hero.secondaryAction.label}</a>
        </div>
      </div>
      <div className="hero-visual">
        {hero.cards.map((card) => (
          <button
            key={card.title}
            type="button"
            className="card hero-card"
            onClick={() => setActiveCard(card)}
          >
            <img src={card.image} alt={card.alt} />
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </button>
        ))}
      </div>

      {activeCard ? (
        <div className="image-modal" role="dialog" aria-modal="true" aria-labelledby="image-modal-title">
          <div className="image-modal-backdrop" onClick={() => setActiveCard(null)} />
          <div className="image-modal-content">
            <button
              type="button"
              className="modal-close"
              aria-label="Close image preview"
              onClick={() => setActiveCard(null)}
            >
              ×
            </button>
            <h3 id="image-modal-title">{activeCard.title}</h3>
            <img src={activeCard.image} alt={activeCard.alt} />
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default Hero;
