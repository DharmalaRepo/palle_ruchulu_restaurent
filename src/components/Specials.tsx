import config from '../config';

function Specials() {
  const { specials } = config;

  return (
    <section id="specials" className="section">
      <div className="section-heading">
        <h2>{specials.title}</h2>
        <p>{specials.description}</p>
      </div>
      <div className="feature-grid">
        {specials.items.map((item) => (
          <article key={item.title} className="feature-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.price ? <div className="price">{item.price}</div> : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;
