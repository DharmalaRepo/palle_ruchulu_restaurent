function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <h2>About Sunset Bistro</h2>
        <p>
          Sunset Bistro brings approachable fine dining to the neighborhood with a menu that celebrates
          vibrant flavors, friendly service, and thoughtful design.
        </p>
      </div>
      <div className="about-grid">
        <div>
          <p>
            Our kitchen blends coastal influences with a commitment to sustainability. We craft every dish
            around peak-season ingredients and offer a menu that changes to reflect what’s freshest.
          </p>
          <p>
            Whether you’re joining us for a weekend brunch, a cozy dinner, or a celebratory gathering, our team is dedicated to creating a memorable experience from the first sip to the last bite.
          </p>
        </div>
        <div className="about-image" aria-hidden="true"></div>
      </div>
    </section>
  );
}

export default About;
