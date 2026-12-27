import React, { useEffect, useState } from 'react';
import img1 from '../assets/teams-today.png';
import img2 from '../assets/teams-today22.jpg';
import img3 from '../assets/teams-today3.png';
import './intro.css';

export const Intro = () => (
  <section className="m-intro">
    <h2><small>A new way of building</small>What's Fourth Wall Architect?</h2>
    <div>
      <p>Fourth Wall Architect is a leading architectural firm specializing in the art and science of designing innovative, sustainable, and functional spaces. We believe that architecture should not only be aesthetically captivating but also serve the needs of modern living while respecting the environment. Our expertise spans across interior and exterior designs, offering a seamless blend of creativity and practicality in every project.</p>
      <p>At Fourth Wall Architect, we pride ourselves on delivering bespoke architectural solutions tailored to the unique vision of each client. Whether it’s residential, commercial, or urban projects, we focus on enhancing the structural integrity and visual appeal of spaces. Our team of highly skilled architects and designers work collaboratively to transform ideas into reality, ensuring the highest standards of quality, efficiency, and sustainability.</p>
      <p>Our commitment to innovation drives us to explore new materials, technologies, and design principles, constantly pushing the boundaries of what’s possible in architecture. With a deep understanding of Vastu Shastra and contemporary design trends, Fourth Wall Architect brings timeless elegance and cutting-edge solutions together to create spaces that inspire and endure.</p>
    </div>
  </section>
);

const photos = [img1, img2, img3];

export const TeamBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((i) => (i + 1) % photos.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="m-banner">
      {photos.map((src, i) => <img key={src} src={src} alt="" className={i === current ? 'on' : ''} />)}
      <p>We are a team of over <b>20</b> professionals specializing in architecture and structural design. Our expertise covers interior and exterior spaces, ensuring innovative and sustainable designs for our clients.</p>
    </section>
  );
};
