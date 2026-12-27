import React, { useEffect, useState } from 'react';
import './Counter.css';

const Counter= () => {
  const [countersVisible, setCountersVisible] = useState(false);
  const [counts, setCounts] = useState({ websites: 0, hours: 0, min: 0, satisfaction: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('counter-section');
      if (!section) return;
      const position = section.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      const visible = position < screenPosition && position > -screenPosition;

      setCountersVisible(visible);
      section.classList.toggle('active', visible);
    };

    handleScroll(); // in case the section is already on screen
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (countersVisible) {
      const interval = setInterval(() => {
        setCounts((prevCounts) => ({
          websites: Math.min(prevCounts.websites + 1, 99.9),
          hours: Math.min(prevCounts.hours + 10, 1000),
          min: Math.min(prevCounts.min + 0.01, 1),
          satisfaction: Math.min(prevCounts.satisfaction + 1, 97),
        }));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [countersVisible]);

  return (
    // <section id="counter-section" className="counter-section">
    //   <div className="counter-box">
    //     <h1>{counts.websites.toFixed(1)}%</h1>
    //     <p> support</p>
    //   </div>
    //   <div className="counter-box">
    //     <h1>{counts.hours}+</h1>
    //     <p>hours of development invested</p>
    //   </div>
    //   <div className="counter-box">
    //     <h1>{counts.min.toFixed(2)} min</h1>
    //     <p>to start using the widget</p>
    //   </div>
    //   <div className="counter-box">
    //     <h1>{counts.satisfaction}%</h1>
    //     <p>customer satisfaction rate</p>
    //   </div>
    
    // </section>
    <section id="counter-section" className="counter-section">
  <div className="counter-box">
    <h1>{counts.websites.toFixed(1)}%</h1>
    <p style={{ all: 'unset', color: 'grey', fontSize: '16px', fontWeight: '500' }}>support</p>
  </div>
  <div className="counter-box">
    <h1>{counts.hours}+</h1>
    <p style={{ all: 'unset', color: 'grey', fontSize: '16px', fontWeight: '500' }}>hours of development invested</p>
  </div>
  <div className="counter-box">
    <h1>{counts.min.toFixed(2)} min</h1>
    <p style={{ all: 'unset', color: 'grey', fontSize: '16px', fontWeight: '500' }}>to start using the widget</p>
  </div>
  <div className="counter-box">
    <h1>{counts.satisfaction}%</h1>
    <p style={{ all: 'unset', color: 'grey', fontSize: '16px', fontWeight: '500' }}>customer satisfaction rate</p>
  </div>
</section>

  );
};

export default Counter;




