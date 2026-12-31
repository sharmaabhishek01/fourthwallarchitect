import React, { useState, useEffect } from "react";
import "../extras.css"; // Import the CSS file for animation
import LogoComp from '../../assets/logo-final-touch-12.png';

const Welcomepopup = () => {
  const [showPopup, setShowPopup] = useState(() => !sessionStorage.getItem('welcomed'));

  useEffect(() => {
    // Automatically hide the popup after 3 seconds
    const timer = setTimeout(() => {
      setShowPopup(false);
      sessionStorage.setItem('welcomed', '1');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content" role="status">
            <div className="wl-brand">
              <span className="wl-mark" style={{ backgroundImage: `url(${LogoComp})` }} aria-hidden="true" />
              <h2 className="wl-word">Fourth Wall <small>Architect</small></h2>
            </div>
            <p>Hand of Dreams</p>
            <span className="wl-bar" aria-hidden="true" />
          </div>
        </div>
      )}
    </>
  );
};

export default Welcomepopup;



