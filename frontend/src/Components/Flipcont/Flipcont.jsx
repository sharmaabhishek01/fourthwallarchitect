import React, { useState } from 'react';
import './Gallery.css';

const names = ['Home-one1', 'Home-two2', 'Home-three3', 'Home-four', 'Home-five5', 'House-six6', 'House-seven7', 'House-eight8'];
const files = require.context('../../assets', false, /(Home|House)-[a-z0-9]+\.jpg$/);
const photos = names.map((name) => files(`./${name}.jpg`));

const Flipcont = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="fc">
      <span>Our process</span>
      <h2>From Imagination <em>to Reality</em></h2>
      <p className="fc-lead">From the first spark of imagination to the final structure, we guide you through every step.</p>
      <ol className="fc-steps">
        <li><b>Imagine</b>We listen to your vision and needs.</li>
        <li><b>Design</b>Creative concepts, shaped with technical care.</li>
        <li><b>Build</b>A functional, inspiring space made for you.</li>
      </ol>

      <div id="fc-grid" className="fc-grid">
        {photos.slice(0, showAll ? photos.length : 4).map((src, i) => (
          <img key={src} src={src} alt={`Project ${i + 1}`} loading="lazy" />
        ))}
      </div>

      <button type="button" aria-expanded={showAll} aria-controls="fc-grid" onClick={() => setShowAll(!showAll)}>
        {showAll ? 'Show less' : 'View all 8 photos'}
      </button>
    </section>
  );
};

export default Flipcont;
