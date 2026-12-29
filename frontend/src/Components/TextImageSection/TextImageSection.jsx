import React from 'react';
import './Approach.css';
import house from '../../assets/House-six6.jpg';

const points = [
  ['Designed to relax & inspire', 'At Fourth Wall Architect, we design spaces that seamlessly blend relaxation and inspiration. Our focus on aesthetics, comfort, and positive energy ensures every project fosters tranquility and sparks creativity.'],
  ['Sustainable', 'Sustainability is at the heart of our designs. We prioritize eco-friendly materials and energy-efficient solutions, creating spaces that minimize environmental impact while maximizing functionality and beauty.'],
  ['Flexible', 'Flexibility drives our designs. We create adaptable spaces tailored to your evolving needs, ensuring that every project is versatile, functional, and capable of growing with you over time.'],
  ['Efficient', 'Efficiency is key. We design spaces that optimize functionality and resource use, ensuring seamless workflows, minimal waste, and maximum impact in both design and performance.'],
];

const TextImageSection = () => (
  <section className="ap">
    <header>
      <span>Our approach</span>
      <h2>Spaces designed <em>around you</em></h2>
    </header>

    <div className="ap-grid">
      <ol>
        {points.map(([title, text], i) => (
          <li key={title}>
            <b aria-hidden="true">{`0${i + 1}`}</b>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <figure>
        <img src={house} alt="House design by Fourth Wall Architect" loading="lazy" />
      </figure>
    </div>
  </section>
);

export default TextImageSection;
