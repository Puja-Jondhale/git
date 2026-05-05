import React from "react";
import "./Electronics.css";

const Electronics = () => {
  return (
    <section className="electronics-hero">

      {/* BACKGROUND IMAGE */}
      <img
        src="/electronics-banner.jpg"
        alt="electronics"
        className="hero-img"
      />

      {/* DARK OVERLAY */}
      <div className="overlay"></div>

      {/* CONTENT */}
      <div className="hero-content">
        <h1>
          From Prototype To Podium: Your Partner <br />
          In Electronics Manufacturing.
        </h1>

        <p>Built for speed, quality, and scale.</p>

        <button className="hero-btn">
          Talk to our Team <span>→</span>
        </button>
      </div>

    </section>
  );
};

export default Electronics;