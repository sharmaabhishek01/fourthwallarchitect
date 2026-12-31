import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/teams-today.png';
import img2 from '../assets/teams-today3.png';
import img3 from '../assets/Home-for64.png';
import { Footer } from '../Components/Closing';
import './service.css';
import { PageNav, MoreServices } from './ServiceParts';

const images = [img1, img2, img3];
const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%' };

const types = [
  ['Residential Construction', 'We specialize in building dream homes. From compact modern homes to luxurious multi-story bungalows, our team ensures the right blend of aesthetics, utility, and Vastu compliance. Every home we construct is thoughtfully planned and executed to meet the unique lifestyle needs of our clients.'],
  ['Commercial Construction', 'Your business space should reflect your brand. We construct innovative office spaces, showrooms, retail outlets, and industrial facilities with functionality, durability, and visual appeal in mind. Our commercial projects stand out for their modern design and optimal use of space.'],
  ['Institutional & Infrastructure Projects', 'We also undertake the construction of schools, hospitals, public utility buildings, and urban infrastructure. Our team ensures compliance with government norms, sustainability standards, and community needs.'],
];

const reasons = [
  ['Design-Build Integration', 'Unlike traditional construction firms, we offer design and build services. That means your vision is realized with zero disconnect between the design and execution teams, leading to better coordination, cost efficiency, and quicker timelines.'],
  ['Experienced Team', 'With over 20 skilled professionals working across Bihar, our team comprises architects, structural engineers, site supervisors, contractors, and artisans, all aligned with our company’s quality-first approach.'],
  ['Customization at Every Step', 'We don’t believe in one-size-fits-all. Every construction project is tailor-made to client requirements — from the layout and materials to finishes and smart home integration.'],
  ['Quality Materials and Sustainable Practices', 'We source top-quality materials and embrace eco-friendly practices. Our builds focus on energy efficiency, water conservation, and reducing carbon footprints, aligning with green building principles.'],
  ['Timely Delivery', 'We know the value of time in construction. Our commitment to strict timelines, combined with smart planning and resource management, ensures projects are delivered as promised — without compromising quality.'],
  ['Post-Construction Support', 'Our services don’t end with project handover. We offer after-service support, maintenance guidance, and renovation options as your needs evolve.'],
];

const steps = [
  ['Initial Consultation & Site Visit', 'We begin by understanding your requirements, preferences, and budget. A site analysis is conducted to assess technical feasibility and environmental factors.'],
  ['Design Finalization & Approval', 'Our architects and engineers collaborate to produce detailed architectural, structural, and 3D design plans for your review and approval.'],
  ['Execution & Construction', 'Our construction team takes charge with continuous monitoring and regular client updates. Safety protocols, material quality, and work ethics are strictly adhered to.'],
  ['Handover & Support', 'Once the structure is complete, we conduct a final walkthrough, resolve any punch-list items, and formally hand over the completed project.'],
];

const Construction = () => {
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
          <h1>Construction Services</h1>
          <p>We provide top-tier building construction services for residential, commercial, and industrial projects. Our expertise ensures safety, sustainability, and modern design.</p>
        </div>
      </header>

      <PageNav />
      <main className="svc-body">
        <h2>Why Choose Our Construction Services?</h2>
        <p>At Fourth Wall Architect, we bring years of experience and a commitment to excellence in every project we undertake. From foundational planning to finishing touches, we ensure quality, durability, and client satisfaction. Our team is composed of licensed professionals who prioritize safety, compliance, and design innovation.</p>
        <p>Whether you're building a new home, renovating a commercial facility, or managing an industrial upgrade, our services are tailored to meet your specific goals and budget. We use state-of-the-art tools and sustainable materials to ensure every structure stands the test of time.</p>
        <p>Contact us today to discuss your construction needs, and let's build something exceptional together.</p>

        <h2>What We Offer in Our Construction Services</h2>
        <p>Our construction services encompass a comprehensive range of solutions suitable for residential, commercial, institutional, and infrastructure projects. Whether it’s constructing a luxury villa, a corporate headquarters, or a public institution, Fourth Wall Architect brings unmatched expertise and commitment to excellence.</p>
        {types.map(([title, text]) => <section key={title}><h4>{title}</h4><p>{text}</p></section>)}

        <h2>Why Choose Fourth Wall Architect for Construction?</h2>
        <p>Choosing the right construction partner can make or break your project. Here’s why Fourth Wall Architect stands out:</p>
        {reasons.map(([title, text]) => <p key={title}><b>{title}:</b> {text}</p>)}

        <h2>Our Construction Process: Transparent & Client-Centric</h2>
        <p>Here’s a snapshot of how we approach each project:</p>
        <ol>{steps.map(([title, text]) => <li key={title}><b>{title}.</b> {text}</li>)}</ol>
      </main>
      <MoreServices />
      <Footer />
    </>
  );
};

export default Construction;
