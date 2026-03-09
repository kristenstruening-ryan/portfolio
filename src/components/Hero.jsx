import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Kristen Struening-Ryan</h1>
          <p className="title-tag">Software Developer</p>
          <div className="accent-bar"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
