import React from 'react';

export default function Contact() {
  return (
    <section id="contact" style={{ background: 'var(--color-primary)', color: '#fff' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h2 style={{ color: '#fff' }}>Ready to elevate your dining experience?</h2>
        <p>
          Reach our team directly at{' '}
          <a href="mailto:gaorgaoe@gmail.com" style={{ color: '#fff', textDecoration: 'underline' }}>
            gaorgaoe@gmail.com
          </a>{' '}
          — or tap the button below to chat on WhatsApp.
        </p>
        <a
          href="https://wa.me/123456789?text=I%20want%20to%20learn%20more%20about%20SpyDishTest"
          className="btn"
          style={{ marginTop: '1rem', background: 'var(--color-warm)' }}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message Us
        </a>
      </div>
    </section>
  );
}
