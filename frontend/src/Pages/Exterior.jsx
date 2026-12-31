import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/Home-one1.jpg';
import img2 from '../assets/House-eight8.jpg';
import img3 from '../assets/Home-five5.jpg';
import { Footer } from '../Components/Closing';
import './service.css';
import { PageNav, MoreServices } from './ServiceParts';

const images = [img1, img2, img3];
const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%' };

const services = [
  ['Façade Design', 'We create bold, contemporary, or traditional facades based on client preference and architectural context. Materials like stone, glass, wood, metal, and textured finishes are used innovatively to ensure durability and visual harmony.'],
  ['3D Exterior Visualization', 'See your project come alive before it\'s built. With our photorealistic 3D renders and walkthroughs, clients can preview their building’s exterior and suggest changes with confidence and clarity.'],
  ['Exterior Renovation & Redesign', 'Looking to upgrade the look of your old building? We provide exterior transformation solutions that modernize outdated structures while preserving their integrity and improving their curb appeal.'],
  ['Landscape & Garden Design', 'A great building deserves a beautiful environment. We design landscapes, driveways, green lawns, patios, and gardens that complement the building and enhance outdoor living.'],
  ['Cladding and Texture Application', 'We work with high-quality materials like HPL, ACP, natural stone, brick tiles, and weatherproof textures to provide a unique finish and long-lasting performance.'],
  ['Lighting Design', 'Exterior lighting plays a huge role in safety and aesthetics. We design ambient, functional, and dramatic lighting layouts to highlight architectural features and create a mesmerizing nighttime view.'],
];

const reasons = [
  ['Custom-Tailored Designs', 'We understand that every client, plot, and project is unique. Our exterior concepts are fully customized to your taste, site conditions, budget, and future use.'],
  ['Experienced Design Professionals', 'With over 20 qualified team members across Bihar, we have deep expertise in both modern and vernacular design styles. Our architects and exterior designers stay ahead of trends to bring you timeless results.'],
  ['Material Expertise', 'From eco-friendly paints to durable façade panels, we recommend materials based on aesthetics, maintenance, budget, and climate. This ensures your building looks great for years with minimal upkeep.'],
  ['Climate-Responsive Designs', 'We consider Bihar’s hot summers, monsoon rains, and regional climate while designing the outer layer — to ensure the structure remains energy-efficient, breathable, and weather-resistant.'],
  ['End-to-End Execution', 'We offer full support from concept design to material sourcing to final implementation, working closely with contractors, masons, and civil engineers for flawless execution.'],
];

const steps = [
  ['Client Consultation', 'Understanding your preferences, goals, budget, and property type. Conducting site analysis to evaluate sunlight, views, surrounding buildings, and wind patterns.'],
  ['Concept Design', 'Preparing multiple concept options with mood boards, references, and materials. 3D renders, elevations, and color schemes are shared for review and selection.'],
  ['Detailed Design', 'Finalizing façade features, materials, lighting, and landscaping plans. Construction-ready drawings and 3D walkthroughs provided.'],
  ['Execution & Site Supervision', 'Coordinating with civil teams and contractors for accurate implementation. On-site visits to ensure adherence to design and quality standards.'],
];

const benefits = ['Thermal insulation', 'Waterproofing', 'UV and weather resistance', 'Dust and pollution control', 'Privacy & security', 'Low maintenance finishes'];
const clients = ['Homeowners building villas, duplexes, or bungalows', 'Commercial clients for showrooms, offices, hotels, restaurants', 'Builders and developers seeking façade design for housing complexes', 'Educational and healthcare institutions', 'Renovation projects for heritage or aging structures'];
const materials = ['Exterior-grade ACP & HPL panels', 'Natural stone (sandstone, granite, slate)', 'Cement-based texture plasters', 'High-durability exterior paints', 'Metal grills, jalis, and custom cladding', 'Weatherproof wooden panels', 'Solar-integrated roofing options'];

const list = (items) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;

const Exterior = () => {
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
          <h1>Exterior Services</h1>
          <p>We design facades, landscapes and lighting that improve the look, function and long-term durability of your building.</p>
        </div>
      </header>

      <PageNav />
      <main className="svc-body">
        <h2>Why Choose Our Exterior Services?</h2>
        <h4>Exterior Design Services – Shaping First Impressions with Fourth Wall Architect</h4>
        <p>At Fourth Wall Architect, we believe that the exterior of a building is more than just a shell — it's the first impression, the identity, and the face of your dream project. Whether it's a home, commercial property, villa, or institutional building, our Exterior Design Services are crafted to elevate aesthetic appeal, functionality, and long-term durability.</p>
        <p>From modern facades and sustainable cladding to stunning landscapes and entryways, we redefine exteriors that inspire admiration and stand the test of time.</p>

        <h2>Our Vision for Exterior Design</h2>
        <p>A well-designed exterior is not just about beauty; it's about blending architecture, nature, and functionality. At Fourth Wall Architect, we approach exterior design with an architectural mindset — ensuring that every façade, finish, and feature complements the structure and its surroundings. Whether you're building new or upgrading an existing property, we craft customized solutions that reflect your lifestyle, values, and vision.</p>

        <h2>Exterior Design Services We Offer</h2>
        <p>We specialize in designing and transforming the outer layer of structures into eye-catching, durable, and climate-responsive envelopes. Our comprehensive services include:</p>
        {services.map(([title, text]) => <section key={title}><h4>{title}</h4><p>{text}</p></section>)}

        <h2>Why Choose Fourth Wall Architect for Exterior Design?</h2>
        <p>At Fourth Wall Architect, we don’t just design — we transform. Our exterior services are a blend of innovation, technical excellence, and artistic imagination.</p>
        {reasons.map(([title, text]) => <p key={title}><b>{title}:</b> {text}</p>)}

        <h2>Our Exterior Design Process</h2>
        <p>We follow a clear, step-by-step workflow to ensure smooth delivery and client satisfaction:</p>
        <ol>{steps.map(([title, text]) => <li key={title}><b>{title}.</b> {text}</li>)}</ol>

        <h2>Exterior Design That Goes Beyond Aesthetics</h2>
        <p>Great exteriors are not just about looks — they must also solve real-life challenges. Our designs are planned with practical benefits like:</p>
        {list(benefits)}
        <p>We also integrate Vastu-compliant principles where requested — ensuring harmony between the built environment and the forces of nature.</p>

        <h2>Who We Serve</h2>
        <p>Our exterior services are suitable for a wide range of clients:</p>
        {list(clients)}
        <p>No matter the scale or purpose, Fourth Wall Architect ensures each exterior leaves a lasting impact.</p>

        <h2>Materials We Work With</h2>
        <p>We have deep knowledge and partnerships with suppliers of top exterior materials:</p>
        {list(materials)}
        <p>Our selection ensures the right balance of aesthetics, performance, and value for money.</p>

        <h2>Portfolio – Our Exterior Masterpieces</h2>
        <p>From modern white cubic homes with wooden accents in Patna, to brick-textured commercial spaces in Gaya, to lush green exterior garden layouts in Muzaffarpur — our portfolio reflects the range and refinement of our exterior work.</p>
        <p><Link to="/">Check out our Gallery</Link> to see how we’ve turned ordinary buildings into architectural statements.</p>
      </main>
      <MoreServices />
      <Footer />
    </>
  );
};

export default Exterior;
