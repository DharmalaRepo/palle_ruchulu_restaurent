import { useEffect, useState } from 'react';
import config from '../config';

function Header() {
  const [isBannerOpen, setIsBannerOpen] = useState(false);

  useEffect(() => {
    if (!isBannerOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsBannerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBannerOpen]);

  const isTeluguTitle = /[\u0C00-\u0C7F]/.test(config.site.title);

  return (
    <header className="site-nav">
      <div className="brand">
        <img
          src="/images/banner.jpeg"
          alt={config.site.title}
          className="site-banner"
          role="button"
          aria-label="Open banner image"
          onClick={() => setIsBannerOpen(true)}
          onKeyDown={(e) => { if ((e as any).key === 'Enter') setIsBannerOpen(true); }}
          tabIndex={0}
        />
        <div className={`site-title ${isTeluguTitle ? 'dhurjati' : ''}`}>{config.site.title}</div>
      </div>
      <nav>
        <ul className="nav-links">
          {config.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {isBannerOpen ? (
        <div className="image-modal" role="dialog" aria-modal="true" aria-labelledby="banner-modal-title">
          <div className="image-modal-backdrop" onClick={() => setIsBannerOpen(false)} />
          <div className="image-modal-content">
            <button
              type="button"
              className="modal-close"
              aria-label="Close banner preview"
              onClick={() => setIsBannerOpen(false)}
            >
              ×
            </button>
            <h3 id="banner-modal-title">{config.site.title}</h3>
            <img src="/images/banner.jpeg" alt={config.site.title} />
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Header;
