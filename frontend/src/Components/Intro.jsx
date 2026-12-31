import React, { useEffect, useState } from 'react';
import './intro.css';

// Free Unsplash photos (Ryunosuke Kikuno, Tolu Olubode, Danist Soh)
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=1400&auto=format&fit=crop`;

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

const photos = ['1601074231509-dce351c05199', '1508450859948-4e04fabaa4ea', '1429497419816-9ca5cfb4571a'].map(unsplash);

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
        <p>We are a team of over 20 professionals specializing in architecture and structural design. Our expertise covers interior and exterior spaces, ensuring innovative and sustainable designs for our clients.</p>
        <ul>
          <li><b>20+</b>Professionals</li>
          <li><b>3</b>Core services</li>
          <li><b>Bihar</b>Where we work</li>
        </ul>
        <a href="#contact">Work with us <span aria-hidden="true">→</span></a>
      </div>
      <div className="tb-media">
        {photos.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className={i === current ? 'on' : ''} />)}
      </div>
    </section>
  );
};
