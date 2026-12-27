import React, { useState } from 'react';
import '../middle.css';
import Flipcount1 from '../../assets/Home-one1.jpg';
import Flipcount2 from '../../assets/Home-two2.jpg';
import Flipcount3 from '../../assets/Home-three3.jpg';
import Flipcount4 from '../../assets/Home-four.jpg';
import Flipcount5 from '../../assets/Home-five5.jpg';
import Flipcount6 from '../../assets/House-six6.jpg';
import Flipcount7 from '../../assets/House-seven7.jpg';
import Flipcount8 from '../../assets/House-eight8.jpg';

const Flipcont = () => {
  const [showImages, setShowImages] = useState(false);

  const handleButtonClick = () => {
    setShowImages(!showImages);
  };

  return (
    <div className="flipcont-container">
      <br/>
      <h2 className="flipcont-subtitle">From Imagination to Reality</h2>
     
      <br/><br/>
      <p className="flipcont-description">
        At Fourth Wall Architect, we turn your dreams into reality. From the initial spark of imagination to the final structure, 
        our expert team guides you through every step of the process. Combining innovative design, technical expertise, 
        and attention to detail, 
        we transform creative concepts into functional, inspiring spaces tailored to your vision.
      </p>
      
      {/* Button to show images */}
      <button className="flipcont-button" onClick={handleButtonClick}>
        {showImages ? 'Hide' : 'Show More'}
      </button>

      {/* Conditionally render the images */}
      {showImages && (
        <div className="flipcont-images">
          {[Flipcount1, Flipcount2, Flipcount3, Flipcount4, Flipcount5, Flipcount6, Flipcount7, Flipcount8].map((src, index) => (
            <img key={src} src={src} alt={`Project ${index + 1}`} className='flipcont-image' />
          ))}
        </div>
      )}
    </div>
  );
};

export default Flipcont;




