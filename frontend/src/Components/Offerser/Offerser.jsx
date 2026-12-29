import React from 'react';
import './Vastu.css';
import image from '../../assets/vastu-23.png';

const skills = [
  ['Scale', 'True scale and reduced scale'],
  ['Linear measurement', 'Using a metric tape'],
  ['Angular measurement', 'Using a magnetic compass'],
  ['Geometry for drafting', ''],
  ['Unit of drawing and measurement', ''],
];

const VastuPlan = () => (
  <section className="vp">
    <header>
      <span>Vastu Shastra</span>
      <h2>Vastu <em>House Plan</em></h2>
      <p>Accurate direction and measurement are the foundation of a well-planned house.</p>
    </header>

    <div className="vp-main">
      <img src={image} alt="Vastu house plan diagram" loading="lazy" />
      <div>
        <p>Designing a home according to Vastu Shastra calls for a sound understanding of traditional Vastu Vidya and engineering geometry. Our team brings both together to plan homes that are practical, well measured and aligned with Vastu principles.</p>
        <h3>Skills and knowledge required</h3>
        <ol>
          {skills.map(([name, note]) => (
            <li key={name}><div><b>{name}</b>{note && <small>{note}</small>}</div></li>
          ))}
        </ol>
      </div>
    </div>

    <div className="vp-note">
      <h3>Vastu Shastra <em>principles</em> for house design</h3>
      <div>
        <p>Indian Vastu Shastra describes these principles in detail, and they can be translated into clear steps for planning a house.</p>
        <ul>
          {['Design', 'Layout', 'Measurement', 'Ground preparation', 'Space planning', 'Spatial geometry'].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>Understanding the principles of Vastu Vidya first helps us apply this ancient science of architecture to a modern home.</p>
        <a href="#contact">Discuss your house plan <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
);

export default VastuPlan;
