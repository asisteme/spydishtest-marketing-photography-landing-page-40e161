import React from 'react';

export default function ForRestaurants() {
  const items = [
    {
      title: 'Competitor Pricing Intelligence',
      desc: 'See how your menu stacks up against local rivals in real-time.',
    },
    {
      title: 'Dish Rankings & Sentiment',
      desc: 'Know exactly which dishes delight diners and where to improve.',
    },
    {
      title: 'Diner Interest Heatmaps',
      desc: 'Identify peak demand by hour, day & neighborhood.',
    },
    {
      title: 'AI-Powered Campaigns',
      desc: 'Automate targeted promotions & smart pricing adjustments.',
    },
    {
      title: 'Weekly Executive Reports',
      desc: 'Receive concise scorecards of price moves, reviews & trends.',
    },
  ];
  return (
    <section id="restaurants" style={{ background: '#fff' }}>
      <div className="container">
        <h2>For Restaurants</h2>
        <p>
          Transform decision-making with analytics that turn raw data into tangible growth.
        </p>

        <div className="card-grid">
          {items.map((i) => (
            <div key={i.title} className="card">
              <h3>{i.title}</h3>
              <p>{i.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a
            href="https://wa.me/123456789?text=I%20want%20SpyDishTest%20Pro"
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe to Pro Plan
          </a>
        </div>
      </div>
    </section>
  );
}
