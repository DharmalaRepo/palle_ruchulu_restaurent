import React, { useMemo, useState } from 'react';
import config from '../config';

function Menu() {
  const { menu } = config;
  const items = (menu.items || []).map((it: any) => ({ ...it, tags: it.tags || [] }));
  const categories: string[] = menu.categories || Array.from(new Set(items.flatMap((i: any) => i.tags)));

  const [panelOpen, setPanelOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleCategory = (cat: string) => {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const clearFilters = () => setSelected([]);

  const filtered = useMemo(() => {
    if (!selected || selected.length === 0) return items;
    return items.filter((it: any) => it.tags.some((t: string) => selected.includes(t)));
  }, [items, selected]);

  return (
    <section id="menu" className="section">
      <div className="section-heading">
        <h2>{menu.title}</h2>
        <p>{menu.description}</p>
      </div>

      <div className="menu-filters">
        <button
          className="filters-toggle"
          aria-expanded={panelOpen}
          onClick={() => setPanelOpen((s) => !s)}
        >
          Categories
n          <span style={{ marginLeft: 8, opacity: 0.85 }}>{panelOpen ? '▾' : '▸'}</span>
        </button>

        <div className="category-actions">
          {selected.length > 0 && (
            <button className="button-secondary" onClick={clearFilters} style={{ padding: '0.45rem 0.8rem' }}>
              Clear
            </button>
          )}
        </div>
      </div>

      {panelOpen && (
        <div className="category-panel">
          {categories.map((cat) => {
            const active = selected.includes(cat);
            return (
              <button
                key={cat}
                className={`category-chip ${active ? 'chip--active' : ''}`}
                onClick={() => toggleCategory(cat)}
                aria-pressed={active}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="menu-grid" style={{ marginTop: panelOpen ? '1rem' : '0.5rem' }}>
        {(filtered || []).map((item: any) => (
          <article key={item.name} className="menu-card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: 8 }}>
              <div className="price">{item.price}</div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {item.tags && item.tags.slice(0, 2).map((t: string) => (
                  <span key={t} style={{ fontSize: '0.8rem', color: '#4a654b' }}>#{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;
