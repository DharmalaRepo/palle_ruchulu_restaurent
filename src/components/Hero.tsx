function Hero() {
  return (
    <section id="hero" className="section hero">
      <div className="hero-copy">
        <small>Farm‑fresh ingredients, coastal flavors</small>
        <h1>Welcome to Sunset Bistro</h1>
        <p>
          Discover a modern dining experience with seasonal menus, handcrafted cocktails, and a warm atmosphere made for every occasion.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#menu">View Menu</a>
          <a className="button-secondary" href="#contact">Reserve a Table</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="card">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" alt="Restaurant interior" />
          <h3>Coastal dining space</h3>
          <p>Light-filled seating with a relaxed, modern design.</p>
        </div>
        <div className="card-grid">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80" alt="Plated entree" />
            <h3>Signature dishes</h3>
            <p>Creative flavors crafted from locally sourced produce.</p>
          </div>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80" alt="Cocktail" />
            <h3>Seasonal cocktails</h3>
            <p>Refreshing drinks created to complement the menu.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
