import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, User, List } from 'phosphor-react';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="vintage-navbar">
      <div className="container flex justify-between items-center navbar-inner">
        
        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <List size={28} />
        </button>

        {/* Logo */}
        <Link to="/" className="navbar-brand">
          MOLAK
          <span className="brand-subtitle">Eco Printing</span>
        </Link>

        {/* Desktop Links */}
        <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link to="/portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</Link>
          <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Journal</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </div>

        {/* Icons */}
        <div className="navbar-icons flex gap-md items-center">
          <Link to="/auth"><User size={24} weight="light" /></Link>
          <Link to="/wishlist"><Heart size={24} weight="light" /></Link>
          <Link to="/cart" className="cart-icon-wrapper">
            <ShoppingCart size={24} weight="light" />
            <span className="cart-badge">0</span>
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
