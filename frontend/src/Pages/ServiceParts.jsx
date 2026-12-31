import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Sticky menu built from the page's own section headings
export const PageNav = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const headings = [...document.querySelectorAll('.svc-body h2')];
    setItems(headings.map((heading, i) => {
      heading.id = `part-${i + 1}`;
      return heading.textContent;
    }));
  }, []);

  return (
    <nav className="svc-nav" aria-label="On this page">
      <div>
        {items.map((label, i) => (
          <button key={label} type="button" onClick={() => document.getElementById(`part-${i + 1}`).scrollIntoView({ behavior: 'smooth' })}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
};

const services = [
  ['/interior', 'Interior'],
  ['/exterior', 'Exterior'],
  ['/construction', 'Construction'],
];

export const MoreServices = () => {
  const { pathname } = useLocation();
  return (
    <section className="svc-more">
      <h3>Explore our other services</h3>
      <div>
        {services.filter(([to]) => to !== pathname).map(([to, label]) => (
          <Link key={to} to={to}>{label} <span aria-hidden="true">→</span></Link>
        ))}
      </div>
    </section>
  );
};
