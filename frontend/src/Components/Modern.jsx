import React, { useEffect, useState } from 'react';
import Logo from '../assets/logo-final-touch-12.png';
import video from '../assets/video3.mp4';
import './modern.css';

const links = [
  ['home-container', 'Home'],
  ['about', 'About us'],
  ['project-section', 'Gallery'],
  ['contact', 'Contact us'],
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

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.m-nav')) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [open]);

  const go = (event, id) => {
    event.preventDefault();
    setOpen(false);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <nav className={`m-nav ${solid || open ? 'solid' : ''}`}>
      <a className="m-brand" href="#home-container" onClick={(e) => go(e, 'home-container')}>
        <span className="m-mark" style={{ backgroundImage: `url(${Logo})` }} aria-hidden="true" />
        <span className="m-word">Fourth Wall <small>Architect</small></span>
      </a>
      <ul className={open ? 'open' : ''}>
        {links.map(([to, label]) => (
          <li key={to}>
            <a href={`#${to}`} onClick={(e) => go(e, to)}>
              {label}
            </a>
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
      <p>Hand of Dreams</p>
      <h1><span>A new way</span><span>of building.</span></h1>
      <nav className="m-cta" aria-label="Quick actions">
        <a href="#project-section">View our work</a>
        <a href="#contact">Talk to us</a>
      </nav>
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
      setResult(json.success ? 'Thank you! Your message has been sent.' : 'Could not send your message. Please try again or call us.');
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
      <div className="ct-info">
        <span className="ct-label">Contact us</span>
        <h2>Let’s talk about <em>your project</em></h2>
        <p>Send us a few details, or reach us directly.</p>
        <a href="tel:+917549091730"><small>Call</small>+91 75490 91730</a>
        <a href="https://wa.me/917549091730" target="_blank" rel="noopener noreferrer"><small>WhatsApp</small>Chat with us</a>
        <a href="mailto:anupsharma202@gmail.com"><small>Email</small>anupsharma202@gmail.com</a>
        <address><small>Office</small>Hajipur, Vaishali 844101</address>
      </div>
      <form onSubmit={onSubmit}>
        <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" style={{ display: 'none' }} />
        <label>Your name<input name="name" autoComplete="name" placeholder="Full name" minLength="2" maxLength="60" required /></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" pattern="[0-9+ \-]{10,16}" title="Enter a valid phone number, at least 10 digits" required /></label>
        <label>Email (optional)<input type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
        <label>Message<textarea name="message" rows="5" placeholder="Tell us about your plot, project type and budget" maxLength="1000" required /></label>
        <button disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
        <span role="status" className={result.startsWith('Thank') ? 'ok' : 'error'}>{result}</span>
      </form>
    </section>
  );
};
