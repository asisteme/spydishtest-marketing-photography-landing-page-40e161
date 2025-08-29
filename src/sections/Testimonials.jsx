import React from 'react';

export default function Testimonials() {
  const data = [
    {
      quote:
        'SpyDishTest doubled our lunchtime traffic in under a month! The pricing insights are pure gold.',
      author: 'Chef Maria, La Piazza',
    },
    {
      quote:
        'Finding vegan-friendly spots is finally easy. Love the chat format—feels like texting a foodie friend.',
      author: 'Alex D., diner',
    },
    {
      quote:
        'The weekly reports save me hours. I know exactly which dishes to push on socials.',
      author: 'Sophia Lee, Marketing Manager, Bistro 42',
    },
  ];
  return (
    <section id="testimonials">
      <div className="container">
        <h2>What Our Users Say</h2>
        <div className="card-grid">
          {data.map((t) => (
            <div key={t.author} className="testimonial">
              <p>"{t.quote}"</p>
              <p className="author">— {t.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
