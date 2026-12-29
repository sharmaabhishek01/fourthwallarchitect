import React from 'react';
import './Vision.css';
import building from '../../assets/Home-five5.jpg';

const Construction = () => (
  <section className="vs">
    <figure>
      <img src={building} alt="Multi-storey house design" loading="lazy" />
    </figure>
    <div>
      <span>Our vision</span>
      <h2>We have a vision for the <em>future of construction.</em></h2>
      <h3>Stunning structures, sustainably built</h3>
      <p>Fourth Wall Architect’s network of construction professionals rises to the challenges of a diverse building portfolio, bringing added value to every educational, institutional, residential and commercial project.</p>
      <p>We offer substantial construction experience, competitive pricing, financial strength, integrity and a commitment to your project, supported by a foundation of quality and workplace safety.</p>
      <ul>
        <li>Educational</li>
        <li>Institutional</li>
        <li>Residential</li>
        <li>Commercial</li>
      </ul>
      <a href="#contact">Talk to us <span aria-hidden="true">→</span></a>
    </div>
  </section>
);

export default Construction;
