import React, { useState, useEffect } from 'react';
import './Showcase.css';
import img1 from '../../assets/House-for3.png';
import img2 from '../../assets/House-for6.png';
import img3 from '../../assets/House-for54.png';
import img4 from '../../assets/Home-for22.png';
import img5 from '../../assets/Home-for64.png';

// [file, full width, full height, visible area as "x y width height"] trims the transparent margins
const slides = [
  [img1, 1920, 1440, '121 440 1488 706'],
  [img2, 1500, 894, '261 10 977 874'],
  [img3, 959, 742, '38 72 882 649'],
  [img4, 1364, 1097, '123 150 1109 879'],
  [img5, 1753, 1261, '0 238 1753 1023'],
];

const Flipimage = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, [paused, current]);

  return (
    <section className="sc">
      <span>What we design</span>
      <h2>Architectural <em>Solutions</em></h2>
      <div className="sc-stage">
        {slides.map(([src, width, height, box], i) => (
          <svg key={src} viewBox={box} preserveAspectRatio="xMidYMax meet" className={i === current ? 'on' : ''} role="img" aria-label={`House design ${i + 1}`} aria-hidden={i !== current}>
            <image href={src} width={width} height={height} />
          </svg>
        ))}
      </div>
      <div className="sc-dots">
        <button type="button" className="sc-pause" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
        {slides.map(([src], i) => (
          <button key={src} type="button" aria-label={`Show design ${i + 1}`} aria-current={i === current} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </section>
  );
};

export default Flipimage;
