const testimonials = [
  {
    name: 'Aditi',
    quote: 'Fantastic atmosphere and the food tasted fresh and vibrant. Highly recommend the salmon.',
  },
  {
    name: 'Rohan',
    quote: 'The service was thoughtful, and the cocktails were refreshing. I will be back soon.',
  },
];

function Testimonials() {
  return (
    <section className="section">
      <div className="section-heading">
        <h2>What Guests Say</h2>
        <p>Enjoy a warm, inviting dining destination where every meal feels special.</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article key={item.name} className="testimonial-card">
            <h3>{item.name}</h3>
            <p>“{item.quote}”</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
