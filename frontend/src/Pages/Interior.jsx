import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/image-13.jpg';
import img2 from '../assets/image-14.jpg';
import img3 from '../assets/image-15.jpg';
import { Footer } from '../Components/Closing';
import './service.css';
import { PageNav, MoreServices } from './ServiceParts';

const images = [img1, img2, img3];
const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%' };

const offers = [
  ['Residential Interiors', 'We design homes that feel truly yours—be it a modern apartment, luxurious villa, or compact studio. From cozy living rooms and elegant bedrooms to modular kitchens and Vastu-friendly pooja rooms, every corner is planned with balance and harmony.'],
  ['Commercial Interiors', 'Make a statement with commercial interiors that are both inviting and efficient. We create smart, space-optimized designs for:', ['Offices', 'Retail stores', 'Showrooms', 'Salons & Spas', 'Clinics & Cafés']],
  ['3D Interior Visualization', 'With realistic 3D views and walkthroughs, we help you visualize the full design before execution. It brings clarity, saves time, and ensures there are no surprises.'],
  ['Furniture & Custom Carpentry', 'Our custom furniture designs—modular wardrobes, TV units, storage beds, work desks, and more—maximize space and style, tailored to your dimensions and preferences.'],
  ['Lighting & False Ceiling Design', 'From ambient lighting to elegant ceiling panels, we design the overhead view to match the mood and function of your space.'],
  ['Color, Texture & Material Selection', 'We help you choose color palettes, wallpapers, tiles, laminates, and materials that blend aesthetics with practicality and durability.'],
];

const reasons = [
  ['Tailor-Made Designs', 'We listen, understand, and design according to your lifestyle, not just trends.'],
  ['Experienced Team', 'Our skilled interior architects and designers have years of experience creating unique environments across Bihar.'],
  ['Budget Flexibility', 'We offer options for every budget, ensuring quality and visual appeal at every price point.'],
  ['End-to-End Execution', 'From concept and planning to sourcing and site supervision—we handle it all so you don’t have to.'],
];

const steps = [
  ['Consultation & Site Visit', 'We understand your vision, take measurements, and explore ideas.'],
  ['Concept Design & Planning', 'Layouts, furniture planning, and style boards are created and refined.'],
  ['3D Visualization', 'Realistic renders are shared for approval and feedback.'],
  ['Material Finalization & Execution', 'Once approved, we begin execution with constant quality checks.'],
  ['Handover', 'Your dream space is delivered—on time, within budget, and ready to live or work in.'],
];

const Interior = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % images.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="svc-hero svc-top">
        {images.map((src, i) => (
          <img key={src} src={src} alt="" style={{ ...fill, objectFit: 'cover', opacity: i === current ? 1 : 0, transition: 'opacity 1s' }} />
        ))}
        <div>
          <Link to="/"><span aria-hidden="true">&larr;</span>Back to Home</Link>
          <h1>Interior Services</h1>
          <p>We design residential and commercial interiors, from layout planning to final décor, that blend comfort, function and style.</p>
        </div>
      </header>

      <PageNav />
      <main className="svc-body">
        <h2>Why Choose Our Interior Services?</h2>
        <p>At Fourth Wall Architect, we believe that interiors are not just about walls and furniture—they are about creating meaningful spaces that enrich daily life. Whether it's a home, office, boutique, restaurant, or any commercial environment, our Interior Design Services are thoughtfully curated to reflect your personality, fulfill your needs, and enhance comfort and style.</p>
        <p>From layout planning to final décor, our team blends creativity, functionality, and precision to bring your space to life with elegance and soul.</p>

        <h2>What We Offer</h2>
        {offers.map(([title, text, list]) => (
          <section key={title}>
            <h4>{title}</h4>
            <p>{text}</p>
            {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}

        <h2>Why Choose Us?</h2>
        {reasons.map(([title, text]) => <p key={title}><b>{title}:</b> {text}</p>)}

        <h2>Our Interior Design Process</h2>
        <ol>{steps.map(([title, text]) => <li key={title}><b>{title}.</b> {text}</li>)}</ol>

        <h2>Your Space, Our Passion</h2>
        <p>From minimalist modern interiors to vibrant traditional styles, Fourth Wall Architect is committed to turning your space into a masterpiece of comfort and creativity. Let’s design interiors that make you feel proud every day.</p>
        <p><a href="tel:+917549091730">Call us today for a free consultation: +91 75490 91730</a></p>
        <p>Serving Patna, Muzaffarpur and across Bihar.</p>
      </main>
      <MoreServices />
      <Footer />
    </>
  );
};

export default Interior;
