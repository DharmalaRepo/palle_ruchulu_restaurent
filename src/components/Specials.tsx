const specials = [
  {
    title: 'Sunset Citrus Salmon',
    description: 'Pan-seared salmon with orange glaze, roasted fennel, and seasonal greens.',
  },
  {
    title: 'Herb-Roasted Chicken',
    description: 'Slow-roasted chicken breast with rosemary jus and garlic mashed potatoes.',
  },
  {
    title: 'Summer Garden Salad',
    description: 'A crisp mix of market vegetables, avocado, and lemon vinaigrette.',
  },
];

function Specials() {
  return (
    <section id="specials" className="section">
      <div className="section-heading">
        <h2>Chef's Specials</h2>
        <p>Fresh plates inspired by local seasonality and balanced with bold, comforting flavors.</p>
      </div>
      <div className="feature-grid">
        {specials.map((item) => (
          <article key={item.title} className="feature-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;
