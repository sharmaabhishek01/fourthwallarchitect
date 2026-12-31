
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
