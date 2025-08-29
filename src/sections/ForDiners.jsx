import React from 'react';

export default function ForDiners() {
  const items = [
    {
      title: 'Explore Restaurants',
      desc: 'Find places tailored to your taste & location in seconds.',
    },
    {
      title: 'Discover Featured Dishes',
      desc: 'Browse trending meals & curated menus near you.',
    },
    {
      title: 'Read Reviews & Rankings',
      desc: 'Tap into authentic feedback and popularity analytics.',
    },
  ];
  return (
    <section id="diners">
      <div className="container">
        <h2>For Diners</h2>
        <p>
          SpyDishTest delivers a frictionless chat experience so you can
          effortlessly decide where (and what) to eat.
        </p>

        <div className="card-grid">
          {items.map((i) => (
            <div key={i.title} className="card">
              <h3>{i.title}</h3>
              <p>{i.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <img
            src="https://images.pexels.com/photos/1638423/pexels-photo-1638423.png?auto=compress&amp;cs=tinysrgb&amp;h=640"
            alt="Chat preview"
            style={{ borderRadius: 'var(--radius)', maxWidth: '320px', width: '100%' }}
          />
        </div>
      </div>
    </section>
  );
}
