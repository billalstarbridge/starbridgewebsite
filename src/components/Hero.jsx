import React from 'react';
import { content } from '../content';

const Hero = () => (
  <section className="hero">
    <div className="hero-inner">
      <h1 className="hero-headline">{content.hero.headline}</h1>
      <p className="hero-subhead">{content.hero.subhead}</p>
    </div>
  </section>
);

export default Hero;
