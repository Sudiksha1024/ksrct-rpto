import React from 'react';

export default function Hero({ title, subtitle, imagePlaceholder, isAirWing }) {
  return (
    <section className="hero-banner">
      <div className="container">
        <div className="hero-banner-content">
          <div className="hero-tag">
            {isAirWing ? 'National Cadet Corps ( NCC )' : 'National Cadet Corps (NCC) '}
          </div>

          <h1 className="hero-title">
            {title} -
            UNITY AND DISCIPLINE
          </h1>

          <p className="hero-subtitle">
            {subtitle ||
              'Building Character, Leadership, Comradeship, and Selfless Service to the Nation.'}
          </p>



        </div>
      </div>
    </section>
  );
}
