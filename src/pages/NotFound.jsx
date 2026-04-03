import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import './Pages.css';

const NotFound = () => {
  return (
    <div className="not-found-page container animate-fade-in" style={{ 
      minHeight: '60vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center' 
    }}>
      <div className="glass-panel text-center" style={{ padding: '4rem 2rem', maxWidth: '500px' }}>
        <ShieldAlert size={64} color="var(--accent)" style={{ marginBottom: '1.5rem', opacity: 0.8 }} />
        <h1 style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>404</h1>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          We're sorry, it looks like you've drifted into uncharted waters. This page doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
