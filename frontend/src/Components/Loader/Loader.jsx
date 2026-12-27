import React, { useState, useEffect } from "react";
import "../extras.css";

const Loader = () => {
  const [loading, setLoading] = useState(false);
  const [scrollDirection, setScrollDirection] = useState(null); // Track scroll direction

  useEffect(() => {
    let lastScrollTop = 0;
    let timer;

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setScrollDirection(scrollTop > lastScrollTop ? "down" : "up");
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For mobile or negative scrolling
      setLoading(true);
      clearTimeout(timer);
      timer = setTimeout(() => setLoading(false), 1000); // hide 1s after scrolling stops
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`loader-container ${loading ? "show" : ""}`}>
      {scrollDirection === "up" ? (
        <div className="loader up-loader"></div>
      ) : (
        <div className="loader down-loader"></div>
      )}
    </div>
  );
};

export default Loader;
