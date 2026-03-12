import React from 'react';
import { content } from '../content';

const Nav = () => (
  <nav className="nav">
    <a href={`mailto:${content.email}`} className="nav-email">
      {content.email}
    </a>
  </nav>
);

export default Nav;
