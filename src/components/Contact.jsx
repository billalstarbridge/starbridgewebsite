import React from 'react';
import { content } from '../content';

const Contact = () => (
  <div className="contact-footer">
    <p className="contact-locations">
      {content.contact.locations.join('  ·  ')}
    </p>
  </div>
);

export default Contact;
