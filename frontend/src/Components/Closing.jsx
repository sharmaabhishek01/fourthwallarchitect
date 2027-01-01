import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-scroll';
import { Link as RouteLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faWhatsapp, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import logo from '../assets/logo-final-touch-12.png';
import client1 from '../assets/sameer-sir.jpg';
import client2 from '../assets/priyanshu-chaudhry.jpg';
import client3 from '../assets/clint-3.jpg';
import './closing.css';

const stats = [
  [99.9, 1, '%', 'support'],
  [1000, 0, '+', 'hours of development invested'],
  [1, 2, ' min', 'to start using the widget'],
  [97, 0, '%', 'customer satisfaction rate'],
];

export const Counter = () => {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start;
      const tick = (time) => {
        start = start || time;
        const p = Math.min((time - start) / 1500, 1);
        setProgress(p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section className="m-stats" ref={ref}>
      {stats.map(([value, decimals, suffix, label]) => (
        <div key={label}><b>{(value * progress).toFixed(decimals)}{suffix}</b>{label}</div>
      ))}
    </section>
  );
};

// [name, photo, photo width, photo height, face crop, review]
const reviews = [
  ['Sameer Zaidi', client1, 1920, 1536, '302 24 960 960', 'Fourth Wall Architect brought our vision to life with stunning design and great attention to detail. Their professionalism made the process effortless.'],
  ['Priyanshu Chaudhry', client2, 1380, 1452, '431 200 380 380', 'Fourth Wall Architect delivered exceptional design solutions for my project. Their creativity exceeded our expectations. Highly recommended!'],
  ['Prince Singh', client3, 1895, 1920, '590 0 620 620', "Fourth Wall Architect provided outstanding designs and service. We're extremely satisfied with their work!"],
];

export const Testimonials = () => (
  <section className="tm">
    <header>
      <span>Testimonials</span>
      <h2>What our <em>clients say</em></h2>
    </header>
    {reviews.map(([name, photo, width, height, crop, text]) => (
      <figure key={name}>
        <blockquote>{text}</blockquote>
        <figcaption>
          <svg viewBox={crop} aria-hidden="true">
            <image href={photo} width={width} height={height} />
          </svg>
          <div><b>{name}</b><small>Client</small></div>
        </figcaption>
      </figure>
    ))}
  </section>
);

const quickLinks = [['home-container', 'Home', 0], ['about', 'About us', -20], ['project-section', 'Gallery', -100], ['contact', 'Contact us', -80]];
const socials = [
  ['WhatsApp', faWhatsapp, 'https://wa.me/917549091730'],
  ['Instagram', faInstagram, 'https://www.instagram.com/fourth_wall_architect?igsh=MWk0bmd6OG82d3hjbw=='],
  ['LinkedIn', faLinkedin, 'https://www.linkedin.com/in/anup-sharma-86399b173'],
];

export const Footer = () => {
  const home = useLocation().pathname === '/';
  return (
  <footer className="m-footer">
    <div className="ft-cta">
      <h2>Let’s build something <em>that lasts.</em></h2>
      <a href="https://wa.me/917549091730" target="_blank" rel="noopener noreferrer">Start a conversation <span aria-hidden="true">→</span></a>
    </div>
    <div className="cols">
      <div>
        <div className="brand">
          <span className="m-mark" style={{ backgroundImage: `url(${logo})` }} aria-hidden="true" />
          <span className="m-word">Fourth Wall <small>Architect</small></span>
        </div>
        <p>Architecture, interior, exterior and construction services in Bihar.</p>
      </div>
      <nav>
        <h3>Explore</h3>
        {home ? quickLinks.map(([to, label, offset]) => (
          <Link key={to} to={to} href={`#${to}`} smooth offset={offset} duration={500}>{label}</Link>
        )) : <RouteLink to="/">Back to home</RouteLink>}
      </nav>
      <address>
        <h3>Contact</h3>
        <span>Hajipur, Vaishali 844101</span>
        <a href="tel:+917549091730">+91 75490 91730</a>
        <a href="mailto:anupsharma202@gmail.com">anupsharma202@gmail.com</a>
      </address>
      <nav>
        <h3>Follow us</h3>
        {socials.map(([name, icon, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={icon} fixedWidth /> {name}</a>
        ))}
      </nav>
    </div>
    <small>
      © {new Date().getFullYear()} Fourth Wall Architect. All rights reserved. Managed by{' '}
      <a href="https://www.linkedin.com/in/abhishek-sharma-006632208/" target="_blank" rel="noopener noreferrer">Abhishek Sharma</a>
    </small>
  </footer>
  );
};
