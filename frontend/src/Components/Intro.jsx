import React, { useEffect, useState } from 'react';
import img1 from '../assets/teams-today.png';
import img2 from '../assets/teams-today22.jpg';
import img3 from '../assets/teams-today3.png';
import './intro.css';

export const Intro = () => (
  <section className="m-intro">
    <div className="in-head">
      <small>A new way of building</small>
      <h2>What’s <em>Fourth Wall Architect?</em></h2>
      <a href="#contact">Start your project <span aria-hidden="true">→</span></a>
    </div>
    <div>
      <p className="in-lead">We design innovative, sustainable and functional spaces that look beautiful, serve modern living and respect the environment.</p>
      <p>Whether your project is residential, commercial or urban, our architects and designers work together to turn your ideas into reality, with solutions tailored to your vision.</p>
      <ul>
        <li><b>Interior and exterior</b>Creativity and practicality in every project.</li>
        <li><b>Tailored solutions</b>Designed around each client’s needs.</li>
        <li><b>Vastu and modern design</b>Timeless principles, contemporary style.</li>
        <li><b>Sustainable thinking</b>New materials, used with care.</li>
      </ul>
    </div>
  </section>
);

const photos = [img1, img2, img3];

export const TeamBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((i) => (i + 1) % photos.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="tb">
      <div className="tb-text">
        <span>Our team</span>
        <h2>Built by <em>professionals</em></h2>
        <strong>20+</strong>
        <p>We are a team of over 20 professionals specializing in architecture and structural design. Our expertise covers interior and exterior spaces, ensuring innovative and sustainable designs for our clients.</p>
        <a href="#contact">Work with us <span aria-hidden="true">→</span></a>
      </div>
      <div className="tb-media">
        {photos.map((src, i) => <img key={src} src={src} alt="" className={i === current ? 'on' : ''} />)}
      </div>
    </section>
  );
};
