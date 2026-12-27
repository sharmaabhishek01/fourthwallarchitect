import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import house from '../assets/house-video.jpg';
import construction from '../assets/teams-today3.png';
import interior from '../assets/services-1.jpg';
import exterior from '../assets/service-2.jpg';
import './sections.css';

const files = require.context('../assets/material', false, /image-\d+\.(jpg|png)$/);
const number = (key) => Number(key.match(/\d+/)[0]);
const photos = files.keys().sort((a, b) => number(a) - number(b)).map(files);

export const About = ({ setPlayState }) => (
  <section className="m-section m-about about">
    <button className="m-media" onClick={() => setPlayState(true)} aria-label="Play video">
      <img src={house} alt="A house designed by Fourth Wall Architect" />
      <span aria-hidden="true" />
    </button>
    <div>
      <h2>About us</h2>
      <p>Welcome to Fourth Wall Architect! We're a passionate team of architects and designers committed to innovative, sustainable design solutions. From sleek modern homes to iconic commercial spaces, we create environments that inspire and endure. Let's build something extraordinary together.</p>
      <p>Modern architecture prioritizes functionality, simplicity, and innovation, often incorporating clean lines, open spaces, and sustainable materials for contemporary living environments.</p>
      <p>Architecture and design bring creativity and function together, turning imagination into spaces that shape the world we live in.</p>
    </div>
  </section>
);

export const Services = () => (
  <section className="m-section">
    <h2>Interior, exterior and construction</h2>
    <div className="m-services">
      {[
        ['/construction', construction, 'Building construction'],
        ['/interior', interior, 'Interior'],
        ['/exterior', exterior, 'Exterior'],
      ].map(([to, src, label]) => (
        <Link key={to} to={to}>
          <img src={src} alt="" />
          <span>{label}</span>
        </Link>
      ))}
    </div>
  </section>
);

export const Projects = () => {
  const [count, setCount] = useState(8);
  const [active, setActive] = useState(null);
  const box = useRef(null);

  const open = (index) => {
    setActive(index);
    box.current.showModal();
  };
  const step = (by) => setActive((i) => (i + by + photos.length) % photos.length);
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };

  return (
    <section className="m-section project-section" id="project-section">
      <div className="m-grid">
        {photos.slice(0, count).map((src, i) => (
          <button key={src} onClick={() => open(i)} aria-label={`View project photo ${i + 1}`}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {count < photos.length && (
        <button className="m-more" onClick={() => setCount(count + 8)}>Show more photos</button>
      )}
      <dialog className="m-box" ref={box} onKeyDown={onKeyDown} onClick={(e) => e.target === box.current && box.current.close()}>
        {active !== null && (
          <>
            <img src={photos[active]} alt={`Project ${active + 1}`} />
            <div>
              <button onClick={() => step(-1)}>‹ Previous</button>
              <span>{active + 1} / {photos.length}</span>
              <button onClick={() => step(1)}>Next ›</button>
            </div>
            <a href={photos[active]} download>Download</a>
          </>
        )}
        <button onClick={() => box.current.close()}>Close</button>
      </dialog>
    </section>
  );
};
