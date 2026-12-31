import React, { useState } from "react";
import "./InfoPopup.css";
import { Link } from "react-scroll";

const BottomRightpopup = () => {
  const [showPopup, setShowPopup] = useState(true);

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup && (
        <aside className="nip" aria-label="Need more info?">
          <button type="button" className="nip-close" onClick={closePopup} aria-label="Close">
            ×
          </button>
          <span>Fourth Wall Architect</span>
          <h3>Need more <em>info?</em></h3>
          <p>Get our brochure or ask us about your project.</p>
          <a className="nip-main" href="/Broucher.pdf" download="Fourth_Wall_Architect_Brochure">
            Download brochure
          </a>
          <Link className="nip-link" to="contact" href="#contact" smooth={true} offset={-80} duration={500}>
            Ask us your question →
          </Link>
        </aside>
      )}
    </>
  );
};

export default BottomRightpopup;
