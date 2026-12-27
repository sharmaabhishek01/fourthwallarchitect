import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/Home-one1.jpg';
import img2 from '../assets/House-eight8.jpg';
import img3 from '../assets/Home-five5.jpg';
import { Footer } from '../Components/Closing';
import './service.css';

const images = [img1, img2, img3];

const Exterior = () => {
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
    fontSize: '1.1rem',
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
          <h1 style={headingStyle}>Exterior Services</h1>
          <p style={textStyle}>
            We design facades, landscapes and lighting that improve the look,
            function and long-term durability of your building.
          </p>
        </div>
      </div>

      <div className="svc-body" style={additionalSectionStyle}>
        <h2>Why Choose Our Exterior Services?</h2>
        <p>
        Exterior Design Services – Shaping First Impressions with Fourth Wall Architect
At Fourth Wall Architect, we believe that the exterior of a building is more than just a shell — it's the first impression, the identity, and the face of your dream project. Whether it's a home, commercial property, villa, or institutional building, our Exterior Design Services are crafted to elevate aesthetic appeal, functionality, and long-term durability.

From modern facades and sustainable cladding to stunning landscapes and entryways, we redefine exteriors that inspire admiration and stand the test of time.
        </p>
        <br/>
        <p>
        🎯 <b>Our Vision for Exterior Design</b>
A well-designed exterior is not just about beauty; it's about blending architecture, nature, and functionality. At Fourth Wall Architect, we approach exterior design with an architectural mindset — ensuring that every façade, finish, and feature complements the structure and its surroundings. Whether you're building new or upgrading an existing property, we craft customized solutions that reflect your lifestyle, values, and vision.
<br/>
<br/>
🏠<b> Exterior Design Services We Offer:-</b>
We specialize in designing and transforming the outer layer of structures into eye-catching, durable, and climate-responsive envelopes. Our comprehensive services include:
<br/>
<br/>
<b>1. Façade Design</b>
We create bold, contemporary, or traditional facades based on client preference and architectural context. Materials like stone, glass, wood, metal, and textured finishes are used innovatively to ensure durability and visual harmony.
<br/>
<br/>
<b>2. 3D Exterior Visualization</b>
See your project come alive before it's built. With our photorealistic 3D renders and walkthroughs, clients can preview their building’s exterior and suggest changes with confidence and clarity.
<br/>
<br/>
<b>3. Exterior Renovation & Redesign</b>
Looking to upgrade the look of your old building? We provide exterior transformation solutions that modernize outdated structures while preserving their integrity and improving their curb appeal.
<br/>
<br/>
<b>4. Landscape & Garden Design</b>
A great building deserves a beautiful environment. We design landscapes, driveways, green lawns, patios, and gardens that complement the building and enhance outdoor living.
<br/>
<br/>
<b>5. Cladding and Texture Application</b>
We work with high-quality materials like HPL, ACP, natural stone, brick tiles, and weatherproof textures to provide a unique finish and long-lasting performance.
<br/>
<br/>
<b>6. Lighting Design</b>
Exterior lighting plays a huge role in safety and aesthetics. We design ambient, functional, and dramatic lighting layouts to highlight architectural features and create a mesmerizing nighttime view.

        </p>
       <p>🌟 <b>Why Choose Fourth Wall Architect for Exterior Design?</b>
At Fourth Wall Architect, we don’t just design — we transform. Our exterior services are a blend of innovation, technical excellence, and artistic imagination.
<br/>
✅<b> Custom-Tailored Designs</b>
We understand that every client, plot, and project is unique. Our exterior concepts are fully customized to your taste, site conditions, budget, and future use.
<br/>
✅<b> Experienced Design Professionals</b>
With over 20 qualified team members across Bihar, we have deep expertise in both modern and vernacular design styles. Our architects and exterior designers stay ahead of trends to bring you timeless results.
<br/>
✅ <b>Material Expertise</b>
From eco-friendly paints to durable façade panels, we recommend materials based on aesthetics, maintenance, budget, and climate. This ensures your building looks great for years with minimal upkeep.
<br/>
✅<b> Climate-Responsive Designs</b>
We consider Bihar’s hot summers, monsoon rains, and regional climate while designing the outer layer — to ensure the structure remains energy-efficient, breathable, and weather-resistant.
<br/>
✅ <b>End-to-End Execution</b>
We offer full support from concept design to material sourcing to final implementation, working closely with contractors, masons, and civil engineers for flawless execution.
<br/>

<br/>
🔨 <b>Our Exterior Design Process</b>
We follow a clear, step-by-step workflow to ensure smooth delivery and client satisfaction:
<br/>
<b>Client Consultation</b>

Understanding your preferences, goals, budget, and property type.

Conducting site analysis to evaluate sunlight, views, surrounding buildings, and wind patterns.
<br/>
<b>Concept Design</b>

Preparing multiple concept options with mood boards, references, and materials.

3D renders, elevations, and color schemes are shared for review and selection.
<br/>
<b>Detailed Design</b>

Finalizing façade features, materials, lighting, and landscaping plans.

Construction-ready drawings and 3D walkthroughs provided.
<br/>
<b>Execution & Site Supervision</b>

Coordinating with civil teams and contractors for accurate implementation.

On-site visits to ensure adherence to design and quality standards.
<br/>


🌳 <b>Exterior Design That Goes Beyond Aesthetics</b>
Great exteriors are not just about looks — they must also solve real-life challenges. Our designs are planned with practical benefits like:
<br/>
<b>Thermal insulation</b>

1.Waterproofing

2.UV and weather resistance

3.Dust and pollution control

4.Privacy & security

5.Low maintenance finishes

We also integrate Vastu-compliant principles where requested — ensuring harmony between the built environment and the forces of nature.
<br/>
<br/>
🏢 <b>Who We Serve</b>
Our exterior services are suitable for a wide range of clients:

Homeowners building villas, duplexes, or bungalows

Commercial clients for showrooms, offices, hotels, restaurants

Builders and developers seeking façade design for housing complexes

Educational and healthcare institutions

Renovation projects for heritage or aging structures

No matter the scale or purpose, Fourth Wall Architect ensures each exterior leaves a lasting impact.
<br/>
<br/>
🧱<b> Materials We Work With</b>
We have deep knowledge and partnerships with suppliers of top exterior materials:

1.Exterior-grade ACP & HPL panels

2.Natural stone (sandstone, granite, slate)

3.Cement-based texture plasters

4.High-durability exterior paints

5.Metal grills, jalis, and custom cladding

6.Weatherproof wooden panels

7.Solar-integrated roofing options
<br/>
Our selection ensures the right balance of aesthetics, performance, and value for money.
<br/>
<br/>
📸<b> Portfolio – Our Exterior Masterpieces</b>
From modern white cubic homes with wooden accents in Patna, to brick-textured commercial spaces in Gaya, to lush green exterior garden layouts in Muzaffarpur — our portfolio reflects the range and refinement of our exterior work.

Check out our Gallery to see how we’ve turned ordinary buildings into architectural statements.</p>
      </div>
      <Footer/>
    </>
  );
};

export default Exterior;
