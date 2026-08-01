const menuItems = [
  {
    name: 'Charred Octopus',
    description: 'Marinated and served with smoked paprika aioli.',
    price: '$18',
  },
  {
    name: 'Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms and parmesan.',
    price: '$22',
  },
  {
    name: 'Lemon Herb Chicken',
    description: 'Grilled chicken with citrus butter and roasted baby potatoes.',
    price: '$24',
  },
  {
    name: 'Roasted Beet Salad',
    description: 'Beets, arugula, pistachios, and citrus dressing.',
    price: '$14',
  },
];

function Menu() {
  return (
    <section id="menu" className="section">
      <div className="section-heading">
        <h2>Menu Highlights</h2>
        <p>Explore a carefully curated selection designed for every palate and intimate dining experience.</p>
      </div>
      <div className="menu-grid">
        {menuItems.map((item) => (
          <article key={item.name} className="menu-card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="price">{item.price}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;
