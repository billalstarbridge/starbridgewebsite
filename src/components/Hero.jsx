import React, { useState } from 'react';
import { content } from '../content';
import starbridgeLogo from '../assets/logos/Starbridge-logo.png';

const Hero = () => {
  const [logoLoaded, setLogoLoaded] = useState(false);

  return (
    <section className="hero">
      <div className={`hero-inner${logoLoaded ? ' hero-inner--loaded' : ''}`}>
        <img
          src={starbridgeLogo}
          alt="Starbridge Global Partners"
          className="hero-logo"
          onLoad={() => setLogoLoaded(true)}
        />
        <div className="hero-text">
          <h1 className="hero-headline">{content.hero.headline}</h1>
          <p className="hero-subhead">{content.hero.subhead}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
