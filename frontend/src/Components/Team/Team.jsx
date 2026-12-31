import React from 'react';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './TeamHello.css';

// Uses the background-free photo when it is present, otherwise the original
const files = require.context('../../assets', false, /finalpic(-cutout)?\.(png|jpeg)$/);
const cutout = files.keys().includes('./finalpic-cutout.png');
const photo = files(cutout ? './finalpic-cutout.png' : './finalpic.jpeg');

const ProfileCard = () => (
  <article className="th-card">
    <div className="th-text">
      <h3>Hello <span aria-hidden="true">👋</span></h3>
      <p className="th-intro"><b>I’m Anup</b> (founder of Fourth Wall Architect)</p>
      <p>A building should look good and also work well for the people who use it every day.</p>
      <p>At Fourth Wall Architect we handle architecture, interiors, exteriors and construction across Bihar, from the first consultation to handover.</p>
      <p>You see your space in 3D before work begins, with Vastu principles included where you want them.</p>
      <p>Have a plot, a home or a business space in mind? Let’s talk about it.</p>
      <p className="th-sign">Anup Sharma</p>

      <div className="th-actions">
        <a className="th-btn" href="https://wa.me/917549091730" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp aria-hidden="true" /> Let’s Talk →
        </a>
        <div>
          <small>Let’s connect</small>
          <a className="th-icon" href="https://www.linkedin.com/in/anup-sharma-86399b173" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>

    <img className={cutout ? 'th-photo th-cut' : 'th-photo'} src={photo} alt="Anup Sharma, founder of Fourth Wall Architect" />
  </article>
);

export default ProfileCard;
