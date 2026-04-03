import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Pages.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section">
        <div className="hero-content container">
          <h1 className="hero-title">
            Immerse Yourself in <br />
            <span className="text-gradient">Pure Luxury</span>
          </h1>
          <p className="hero-subtitle">
            Discover the ultimate relaxation experience with our premium selection of therapeutic hot tubs designed for modern aesthetics and wellness.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              Shop Collection <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Request Consultation
            </Link>
          </div>
        </div>
        <div className="hero-bg-overlay"></div>
        {/* We use the first image as background for the hero section via CSS */}
      </section>

      <section className="features-section container">
        <div className="section-header text-center">
          <h2 className="section-title">Why Choose <span className="text-gradient">AquaLuxe</span></h2>
          <p className="section-desc">Experience unparalleled comfort and state-of-the-art technology.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-lg">
          <div className="feature-card glass-panel">
            <div className="feature-icon">✨</div>
            <h3>Premium Design</h3>
            <p>Crafted with modern aesthetics to complement any indoor or outdoor luxury setting.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon">🌡️</div>
            <h3>Smart Temperature</h3>
            <p>Advanced thermal control systems maintain perfect heat while maximizing energy efficiency.</p>
          </div>
          <div className="feature-card glass-panel">
            <div className="feature-icon">💧</div>
            <h3>Hydrotherapy</h3>
            <p>Strategically placed massage jets designed to relieve tension and promote wellness.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
