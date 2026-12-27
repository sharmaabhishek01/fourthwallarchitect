// import React, { useEffect, useRef } from 'react';
// import './About2.css';
// import Comp from '../../assets/teams-today.png';

// const About = () => {
//   const textRef = useRef(null); // Use ref to track the text content
  
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach(entry => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('animate-text');
//           } else {
//             entry.target.classList.remove('animate-text');
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );
    
//     if (textRef.current) {
//       observer.observe(textRef.current);
//     }

//     return () => {
//       if (textRef.current) {
//         observer.unobserve(textRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="about-section-modern">
//       <div className="about-container-modern">
//         <div className="about-content-modern">
//           <img src={Comp} alt="Team" className='about-img-modern' />
//           <p ref={textRef} className="about-text-modern">
//             We are a team of over <b>20</b> professional experts, specializing in architecture and structural design for both interior and exterior spaces.Our focus is on creating innovative, functional, 
//             and sustainable designs that meet the unique needs of each client. <br />
//             </p>
//             </div>
//       </div>
//     </div>
//   );
// };

// export default About;



import React, { useEffect, useRef, useState } from "react";
import "./About2.css";
import Img1 from "../../assets/teams-today.png";
import Img2 from "../../assets/teams-today22.jpg";
import Img3 from "../../assets/teams-today3.png";

const images = [Img1, Img2, Img3];

const About = () => {
  const textRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-section">
      <div className="about-container">
        <div className="image-slider">
          {images.map((img, index) => (
            <div
              key={index}
              className={`slide ${index === currentIndex ? "active" : ""}`}
              style={{ backgroundImage: `url(${img})` }}
            ></div>
          ))}
        </div>
        <div className="about-content">
          {/* <h2 className="about-title">About Our Team</h2> */}
          <p ref={textRef} className="about-text">
            We are a team of over <b>20</b> professionals specializing in 
            <span className="highlight"> architecture</span> and 
            <span className="highlight"> structural design</span>. Our 
            expertise covers <span className="highlight">interior</span> and 
            <span className="highlight"> exterior spaces</span>, ensuring 
            <span className="highlight"> innovative</span> and 
            <span className="highlight"> sustainable</span> designs for our clients.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
