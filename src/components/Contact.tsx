import config from '../config';

function Contact() {
  const { contact } = config;

  return (
    <section id="contact" className="section">
      <div className="section-heading">
        <h2>{contact.title}</h2>
        <p>{contact.description}</p>
      </div>
      <div className="contact-grid">
        <div>
          <p>{contact.intro}</p>
          <p>{contact.hours}</p>
          <p>
            <strong>Address:</strong> {contact.address}
          </p>
          <p>
            <strong>Phone:</strong> <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </p>
          <p>
            <strong>Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p>
            <a className="map-link" href={contact.mapUrl} target="_blank" rel="noreferrer">
              {contact.mapLabel}
            </a>
          </p>
        </div>
        <div className="contact-card">
          <h3>Visit Us</h3>
          <p>
            We’re proud to share village-style hospitality with every guest. Let us know if you need
            assistance with dietary requests or event planning.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
