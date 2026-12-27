// src/Components/Services/Services.jsx
import React from 'react';
import './Services.css';
import { useNavigate } from 'react-router-dom';

import Comp1 from '../../assets/services-1.jpg';
import Comp2 from '../../assets/service-2.jpg';
import Comp3 from '../../assets/teams-today3.png';

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="redesign-container">
      <header>
        <h2 className="redesign-title">INTERIOR, EXTERIOR<br />& CONSTRUCTIONS</h2>
      </header>

      <div className="redesign-card-container">
        <div className="redesign-card" onClick={() => navigate('/construction')}>
          <img src={Comp3} alt="Construction" className='redesign-card-image' />
          <h3 className="redesign-card-heading">
            Building Construction
            <span className="arrow">&#x2794;</span>
          </h3>
          <p className="card-subtext">(Click to know more)</p>
        </div>

        <div className="redesign-card" onClick={() => navigate('/interior')}>
          <img src={Comp1} alt="Interior" className='redesign-card-image' />
          <h3 className="redesign-card-heading">
            Interior
            <span className="arrow">&#x2794;</span>
          </h3>
          <p className="card-subtext">(Click to know more)</p>
        </div>

        <div className="redesign-card" onClick={() => navigate('/exterior')}>
          <img src={Comp2} alt="Exterior" className='redesign-card-image' />
          <h3 className="redesign-card-heading">
            Exterior
            <span className="arrow">&#x2794;</span>
          </h3>
          <p className="card-subtext">(Click to know more)</p>
        </div>
      </div>
    </div>
  );
};

export default Services;
