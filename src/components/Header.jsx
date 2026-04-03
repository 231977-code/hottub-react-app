import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Droplet } from 'lucide-react';
import { useState } from 'react';
import './Header.css';

const Header = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className="header-glass">
      <div className="container header-container">
        <Link to="/" className="logo">
          <Droplet className="logo-icon" />
          <span className="text-gradient">AquaLuxe</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/products" className={`nav-link ${isActive('/products')}`}>Hot Tubs</Link>
          
          <Link to="/cart" className="cart-link">
            <div className="cart-icon-wrapper">
              <ShoppingCart size={24} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span>Cart</span>
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button 
          className="mobile-toggle btn-icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} color="#f8fafc" /> : <Menu size={24} color="#f8fafc" />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="nav-mobile glass-panel">
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>Hot Tubs</Link>
            <Link to="/cart" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Cart ({cartCount})
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
