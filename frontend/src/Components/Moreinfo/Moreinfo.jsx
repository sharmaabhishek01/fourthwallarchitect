import React from 'react';
import './Brochure.css';

const Moreinfo = () => (
  <section className="br">
    <div className="br-cover" aria-hidden="true">
      <span>Fourth Wall</span>
      <small>Architect</small>
      <b>Brochure</b>
    </div>
    <div className="br-text">
      <span>Company profile</span>
      <h2>Download our <em>brochure</em></h2>
      <p>Discover more about our services, projects and team in our detailed brochure.</p>
      <a href="/Broucher.pdf" download="Fourth_Wall_Architect_Brochure.pdf">
        Download brochure <i aria-hidden="true">↓</i>
      </a>
      <small>PDF file</small>
    </div>
  </section>
);

export default Moreinfo;
