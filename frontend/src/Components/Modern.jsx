import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import Logo from '../assets/logo-final-touch-12.png';
import video from '../assets/video2.mp4';
import './modern.css';

const links = [
  ['home-container', 'Home', 0],
  ['about', 'About us', -20],
  ['project-section', 'Gallery', -170],
  ['contact', 'Contact us', -80],
];

export const Navbar = () => {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`m-nav ${solid || open ? 'solid' : ''}`}>
      <Link to="home-container" smooth duration={500}>
        <img src={Logo} alt="Fourth Wall Architect" />
      </Link>
      <ul className={open ? 'open' : ''}>
        {links.map(([to, label, offset]) => (
          <li key={to}>
            <Link to={to} href={`#${to}`} smooth offset={offset} duration={500} onClick={() => setOpen(false)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <button className="m-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? '×' : '☰'}
      </button>
    </nav>
  );
};

export const Hero = () => (
  <header className="m-hero home-container" id="home-container">
    <video autoPlay loop muted playsInline src={video} />
    <div>
      <h1><span>A new way</span><span>of building.</span></h1>
      <p>Hand of Dreams</p>
    </div>
  </header>
);

export const Contact = () => {
  const [result, setResult] = useState('');
  const [sending, setSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    data.append('access_key', '1655512a-9f5a-4d46-a88b-8702d37a03cb');
    setSending(true);
    setResult('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      setResult(json.message);
      if (json.success) form.reset();
    } catch (error) {
      console.error(error);
      setResult('Could not send your message. Please try again or call us.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="m-contact" id="contact">
      <div>
        <h2>Send a message</h2>
        <p>Tell us about your project, or reach us directly.</p>
        <a className="info" href="mailto:anupsharma202@gmail.com">anupsharma202@gmail.com</a>
        <a className="info" href="tel:+917549091730">+91 7549091730</a>
      </div>
      <form onSubmit={onSubmit}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" required /></label>
        <label>Email (optional)<input type="email" name="email" autoComplete="email" /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
        <span role="status">{result}</span>
      </form>
    </section>
  );
};
