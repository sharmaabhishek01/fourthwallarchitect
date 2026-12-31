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
  <section className="m-section m-about about" id="about">
    <button className="m-media" onClick={() => setPlayState(true)} aria-label="Play video">
      <img src={house} alt="Arched doorway, About us video preview" />
      <span aria-hidden="true" />
    </button>
    <div>
      <span className="m-eyebrow">Who we are</span>
      <h2>About <em>us</em></h2>
      <p className="m-lead">We’re a passionate team of architects and designers committed to innovative, sustainable design.</p>
      <p>From sleek modern homes to commercial spaces, we bring creativity and function together, turning imagination into places that inspire and endure.</p>
      <ul>
        <li>Clean lines</li>
        <li>Open spaces</li>
        <li>Sustainable materials</li>
      </ul>
      <a href="#contact">Let’s build together <span aria-hidden="true">→</span></a>
    </div>
  </section>
);

export const Services = () => (
  <section className="m-section m-serv">
    <span className="m-eyebrow">What we offer</span>
    <h2>Interior, exterior <em>and construction</em></h2>
    <div className="m-services">
      {[
        ['/interior', interior, 'Interior', 'Homes and workplaces planned for comfort, function and style.'],
        ['/exterior', exterior, 'Exterior', 'Façades, landscaping and lighting that shape the first impression.'],
        ['/construction', construction, 'Building construction', 'Residential, commercial and institutional projects, from planning to handover.'],
      ].map(([to, src, label, text], i) => (
        <Link key={to} to={to}>
          <img src={src} alt="" />
          <em aria-hidden="true">{`0${i + 1}`}</em>
          <span><b>{label}</b><small>{text}</small><i aria-hidden="true">↗</i></span>
        </Link>
      ))}
    </div>
  </section>
);

export const Projects = () => {
  const [count, setCount] = useState(10);
  const [active, setActive] = useState(null);
  const box = useRef(null);
  const touchX = useRef(0);

  const onTouchEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
  };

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
      <header className="gl-head">
        <span className="m-eyebrow">Our work</span>
        <h2>Project <em>gallery</em></h2>
      </header>
      <div className="m-grid">
        {photos.slice(0, count).map((src, i) => (
          <button key={src} onClick={() => open(i)} aria-label={`View project photo ${i + 1}`}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className="gl-actions">
        {count < photos.length ? (
          <>
            <button type="button" onClick={() => setCount(count + 10)}>Show more</button>
            <button type="button" onClick={() => setCount(photos.length)}>View all {photos.length} photos</button>
          </>
        ) : (
          <button type="button" onClick={() => { setCount(10); document.getElementById('project-section').scrollIntoView(); }}>Show less</button>
        )}
      </div>
      <dialog className="m-box" ref={box} onKeyDown={onKeyDown} onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd} onClick={(e) => e.target === box.current && box.current.close()}>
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
