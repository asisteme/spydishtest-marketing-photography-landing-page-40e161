import React from 'react';
import logo from '../../logo_spydish.png';

export default function Header() {
  return (
    <header>
      <div className="container hero-content">
        <img src={logo} alt="SpyDishTest logo" className="logo" />
        <h1 className="hero-title">SpyDishTest</h1>
        <p className="hero-sub">
          An intelligent WhatsApp bot connecting diners with restaurants while empowering
          restaurateurs with real-time data &amp; actionable insights.
        </p>
        <a
          href="https://wa.me/123456789?text=I%20want%20to%20start%20with%20SpyDishTest"
          className="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Now on WhatsApp
        </a>
      </div>
    </header>
  );
}
