import React, { useState, useEffect } from "react";
import './about.css';

function About() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    "Crafting pixel-perfect UIs",
    "Building responsive experiences", 
    "Creating with React & modern JS"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-page">
      {/* Dynamic Hero */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <h1 className="hero-name">Hi, I'm <span>Banu</span></h1>
              <h2 className="hero-role">Frontend Developer</h2>
              <div className="hero-subtitle">
                <p className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
                  {slides[0]}
                </p>
                <p className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
                  {slides[1]}
                </p>
                <p className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
                  {slides[2]}
                </p>
              </div>
              {/* Frontend Info + Perfect Buttons */}
              <div className="frontend-info">
               
                <div className="btn-group">
                  <button className="cta-btn primary">About Me</button>
                  <button className="cta-btn secondary">Get In Touch</button>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-container">
                <img src="https://mooddp.com/wp-content/uploads/2025/12/cartoon-style-avatar-whatsapp.jpg" alt="Banu" />
                <div className="image-ring"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Story - REMOVED Skills */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src="banu-hero.jpg" alt="About Banu" />
            </div>
            <div className="about-text">
              <h3>About Me</h3>
              <p>Frontend developer from Chennai, passionate about creating beautiful, responsive websites. Self-taught specializing in HTML, CSS, JavaScript, and React.</p>
              <p>I love clean code, accessibility, and designs that delight users on every device.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
