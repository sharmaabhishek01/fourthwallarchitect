import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/image-13.jpg';
import img2 from '../assets/image-14.jpg';
import img3 from '../assets/image-15.jpg';
import { Footer } from '../Components/Closing';
import './service.css';

const images = [img1, img2, img3];

const Interior = () => {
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
    color: 'white',
  };

  const textStyle = {
    fontSize: '1.25rem',
    maxWidth: '800px',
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
          <h1 style={headingStyle}>Interior Services</h1>
          <p style={textStyle}>
            We design residential and commercial interiors, from layout
            planning to final décor, that blend comfort, function and style.
          </p>
        </div>
      </div>

      <div className="svc-body" style={additionalSectionStyle}>
        <h2>Why Choose Our Interior Services?</h2>
        <p>
        At Fourth Wall Architect, we believe that interiors are not just about walls and furniture—they are about creating meaningful spaces that enrich daily life. Whether it's a home, office, boutique, restaurant, or any commercial environment, our Interior Design Services are thoughtfully curated to reflect your personality, fulfill your needs, and enhance comfort and style.

From layout planning to final décor, our team blends creativity, functionality, and precision to bring your space to life with elegance and soul.
        </p>
        <p>
          <br/>
          <br/>
        🛋️ <b>What We Offer</b>
        <br/>
        <br/>
<b>1. Residential Interiors</b>
We design homes that feel truly yours—be it a modern apartment, luxurious villa, or compact studio. From cozy living rooms and elegant bedrooms to modular kitchens and Vastu-friendly pooja rooms, every corner is planned with balance and harmony.
<br/>
<b>2. Commercial Interiors</b>
Make a statement with commercial interiors that are both inviting and efficient. We create smart, space-optimized designs for:

1.Offices

2.Retail stores

3.Showrooms

4.Salons & Spas

5.Clinics & Cafés
<br/>

<b>3. 3D Interior Visualization</b>
With realistic 3D views and walkthroughs, we help you visualize the full design before execution. It brings clarity, saves time, and ensures there are no surprises.
<br/>
<b>4. Furniture & Custom Carpentry</b>
Our custom furniture designs—modular wardrobes, TV units, storage beds, work desks, and more—maximize space and style, tailored to your dimensions and preferences.
<br/>
<b>5. Lighting & False Ceiling Design</b>
From ambient lighting to elegant ceiling panels, we design the overhead view to match the mood and function of your space.
<br/>
<b>6. Color, Texture & Material Selection</b>
We help you choose color palettes, wallpapers, tiles, laminates, and materials that blend aesthetics with practicality and durability.
<br/>
<br/>
🌟<b> Why Choose Us?</b>
<br/>
Tailor-Made Designs:- We listen, understand, and design according to your lifestyle, not just trends.

Experienced Team:- Our skilled interior architects and designers have years of experience creating unique environments across Bihar.

Budget Flexibility:- We offer options for every budget, ensuring quality and visual appeal at every price point.

End-to-End Execution:- From concept and planning to sourcing and site supervision—we handle it all so you don't have to.
<br/>
<br/>

🛠️<b> Our Interior Design Process</b>
<br/>
Consultation & Site Visit
We understand your vision, take measurements, and explore ideas.

Concept Design & Planning
Layouts, furniture planning, and style boards are created and refined.

3D Visualization
Realistic renders are shared for approval and feedback.

Material Finalization & Execution
Once approved, we begin execution with constant quality checks.

Handover
Your dream space is delivered—on time, within budget, and ready to live or work in.
<br/>
<br/>
🏠 <b>Your Space, Our Passion</b>
<br/>
From minimalist modern interiors to vibrant traditional styles, Fourth Wall Architect is committed to turning your space into a masterpiece of comfort and creativity. Let’s design interiors that make you feel proud every day.
<br/>
📞 Call us today for a free consultation
<br/>
📍 Serving:- Patna, Muzaffarpur and across Bihar
        </p>
        
      </div>
      <Footer/>
    </>
  );
};

export default Interior;
