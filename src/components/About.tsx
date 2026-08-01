import config from '../config';

function About() {
  const { about } = config;

  return (
    <section id="about" className="section">
      <div className="section-heading">
        <h2>{about.title}</h2>
        <p>{about.description}</p>
      </div>
      <div className="about-grid">
        <div>
          {about.details.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="about-image" aria-hidden="true">
          <img src={about.imageUrl} alt={about.imageAlt} />
        </div>
      </div>
    </section>
  );
}

export default About;
