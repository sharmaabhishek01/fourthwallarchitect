import React, { useState, useEffect } from "react";
import "../extras.css"; // Import the CSS file for animation
import LogoComp from '../../assets/one-or-logo-29.png';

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
          <div className="popup-content">
            <img src={LogoComp} alt="Logo" />
            <h2>Welcome to Fourth Wall Architect</h2>
            <p>Hand of Dreams</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Welcomepopup;



