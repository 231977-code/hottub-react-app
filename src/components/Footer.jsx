import React from 'react';
import './Footer.css';
import { Droplet, Globe, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-glass">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="logo">
            <Droplet className="logo-icon" />
            <span className="text-gradient">AquaLuxe</span>
          </div>
          <p className="footer-tagline">Elevating relaxation to an art form. Premium hot tubs for modern living.</p>
          <div className="social-links">
            <a href="#" className="social-icon"><Globe size={20} /></a>
            <a href="#" className="social-icon"><Mail size={20} /></a>
            <a href="#" className="social-icon"><Phone size={20} /></a>
          </div>
        </div>
        
        <div className="footer-links-group">
          <h4 className="footer-title">Quick Links</h4>
          <a href="/">Home</a>
          <a href="/products">Shop Hot Tubs</a>
          <a href="/cart">Your Cart</a>
          <a href="/contact">Contact Us</a>
        </div>

        <div className="footer-links-group">
          <h4 className="footer-title">Support</h4>
          <a href="/faq">FAQ</a>
          <a href="/shipping">Shipping Policy</a>
          <a href="/returns">Returns & Refunds</a>
          <a href="/warranty">Warranty Info</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AquaLuxe Tubs. Full Stack Programming Assignment 01.</p>
      </div>
    </footer>
  );
};

export default Footer;
