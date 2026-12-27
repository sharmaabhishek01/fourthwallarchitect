import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/teams-today.png';
import img2 from '../assets/teams-today3.png';
import img3 from '../assets/Home-for64.png';
import { Footer } from '../Components/Closing';
import './service.css';

const images = [img1, img2, img3];

const Construction = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerStyle = {
    height: '100vh',
    width: '100vw',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: 'sans-serif',
    animation: 'fadeIn 1s ease-in',
  };

  const imageStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 1s ease-in-out',
    zIndex: 1,
  };

  const overlayStyle = {
    position: 'relative',
    zIndex: 2,
    height: '100%',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    color: '#fff',
    textAlign: 'center',
    padding: '2rem',
  };

  const headingStyle = {
    fontSize: '3rem',
    marginBottom: '1rem',
   
  };

  const textStyle = {
    fontSize: '1rem',
    maxWidth: '600px',
    color: 'white',
  };

  const additionalSectionStyle = {
    padding: '4rem 2rem',
    maxWidth: '900px',
    margin: '0 auto',
    fontSize: '1rem',
    lineHeight: '1.8',
    color: '#333',
  };

  const fadeStyles = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  return (
    <>
      <div className="svc-hero" style={containerStyle}>
        <style>{fadeStyles}</style>
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`slide-${index}`}
            style={{
              ...imageStyle,
              opacity: index === current ? 1 : 0,
            }}
          />
        ))}
        <div style={overlayStyle}>
          <Link to="/" style={{ position: 'absolute', top: 20, left: 20, color: 'white' }}>&larr; Back to Home</Link>
          <h1 style={headingStyle}>Construction Services</h1>
          <p style={textStyle}>
            We provide top-tier building construction services for residential,
            commercial, and industrial projects. Our expertise ensures safety,
            sustainability, and modern design.
          </p>
        </div>
      </div>

      <div className="svc-body" style={additionalSectionStyle}>
        <h2>Why Choose Our Construction Services?</h2>
        <br/>
        <p >
          At Fourth Wall Architect, we bring years of experience and a commitment
          to excellence in every project we undertake. From foundational planning
          to finishing touches, we ensure quality, durability, and client
          satisfaction. Our team is composed of licensed professionals who
          prioritize safety, compliance, and design innovation.
        </p>
        <p >
          Whether you're building a new home, renovating a commercial facility, or
          managing an industrial upgrade, our services are tailored to meet your
          specific goals and budget. We use state-of-the-art tools and sustainable
          materials to ensure every structure stands the test of time.
        </p>
        <p >
          Contact us today to discuss your construction needs, and let's build
          something exceptional together.
        </p>
        <br/>
        <br/>
        <div>🏗 <h2>What We Offer in Our Construction Services</h2>
          <br/>
<p >Our construction services encompass a comprehensive range of solutions suitable for residential, commercial, institutional, and infrastructure projects. Whether it’s constructing a luxury villa, a corporate headquarters, or a public institution, Fourth Wall Architect brings unmatched expertise and commitment to excellence.</p>
<br/>
<h4>1. Residential Construction-</h4>
We specialize in building dream homes. From compact modern homes to luxurious multi-story bungalows, our team ensures the right blend of aesthetics, utility, and Vastu compliance. Every home we construct is thoughtfully planned and executed to meet the unique lifestyle needs of our clients.
<br/>
<br/>
<h4>2. Commercial Construction-</h4>
Your business space should reflect your brand. We construct innovative office spaces, showrooms, retail outlets, and industrial facilities with functionality, durability, and visual appeal in mind. Our commercial projects stand out for their modern design and optimal use of space.
<br/>
<br/>
<h4>3. Institutional & Infrastructure Projects-</h4>
We also undertake the construction of schools, hospitals, public utility buildings, and urban infrastructure. Our team ensures compliance with government norms, sustainability standards, and community needs.</div>
<br/>
<br/>
<div>🛠 <h1>Why Choose Fourth Wall Architect for Construction?</h1>
<br/>
Choosing the right construction partner can make or break your project. Here’s why Fourth Wall Architect stands out:
<br/>
<br/>
✅ <b>Design-Build Integration - </b>
Unlike traditional construction firms, we offer design and build services. That means your vision is realized with zero disconnect between the design and execution teams, leading to better coordination, cost efficiency, and quicker timelines.
<br/>
✅ <b>Experienced Team - </b>
With over 20 skilled professionals working across Bihar, our team comprises architects, structural engineers, site supervisors, contractors, and artisans, all aligned with our company’s quality-first approach.
<br/>
✅ <b>Customization at Every Step - </b>
We don’t believe in one-size-fits-all. Every construction project is tailor-made to client requirements — from the layout and materials to finishes and smart home integration.
<br/>
✅ <b>Quality Materials and Sustainable Practices - </b>
We source top-quality materials and embrace eco-friendly practices. Our builds focus on energy efficiency, water conservation, and reducing carbon footprints, aligning with green building principles.
<br/>
✅ <b>Timely Delivery - </b>
We know the value of time in construction. Our commitment to strict timelines, combined with smart planning and resource management, ensures projects are delivered as promised — without compromising quality.
<br/>
✅ <b>Post-Construction Support - </b>
Our services don’t end with project handover. We offer after-service support, maintenance guidance, and renovation options as your needs evolve.</div>
<br/>
<br/>
<p>🧱 <b>Our Construction Process</b>: Transparent & Client-Centric
Here’s a snapshot of how we approach each project:
<br/>
Initial Consultation & Site Visit

We begin by understanding your requirements, preferences, and budget.
<br/>
A site analysis is conducted to assess technical feasibility and environmental factors.
<br/>
<b>Design Finalization & Approval</b>
<br/>
Our architects and engineers collaborate to produce detailed architectural, structural, and 3D design plans for your review and approval.
<br/>
<b>Execution & Construction</b>
<br/>
Our construction team takes charge with continuous monitoring and regular client updates.

Safety protocols, material quality, and work ethics are strictly adhered to.
<br/>
<b>Handover & Support</b>
<br/>
Once the structure is complete, we conduct a final walkthrough, resolve any punch-list items, and formally hand over the completed project.</p>
      </div>
       <Footer />
    </>
  );
};

export default Construction;
