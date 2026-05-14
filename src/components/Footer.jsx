import { Link } from 'react-router-dom';
import { InstagramLogo, FacebookLogo, TwitterLogo, PinterestLogo } from 'phosphor-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="vintage-footer py-xl mt-xl">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>MOLAK</h3>
          <p>Eco Printing Clothing</p>
          <p className="footer-desc">
            Embracing the beauty of nature through sustainable, vintage-inspired fashion. Every piece tells a story.
          </p>
        </div>
        
        <div className="footer-links">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/shop">All Products</Link></li>
            <li><Link to="/shop">New Arrivals</Link></li>
            <li><Link to="/shop">Bestsellers</Link></li>
            <li><Link to="/shop">Featured</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Information</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/portfolio">Portfolio & Gallery</Link></li>
            <li><Link to="/blog">Journal & News</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/admin">Admin Panel</Link></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h4>Newsletter</h4>
          <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="newsletter-form flex">
            <input type="email" placeholder="Enter your email" className="vintage-input" />
            <button type="button" className="btn-primary">Subscribe</button>
          </form>
          <div className="footer-socials flex gap-md mt-lg">
            <a href="#"><InstagramLogo size={24} weight="light" /></a>
            <a href="#"><FacebookLogo size={24} weight="light" /></a>
            <a href="#"><TwitterLogo size={24} weight="light" /></a>
            <a href="#"><PinterestLogo size={24} weight="light" /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom text-center">
        <p>&copy; {new Date().getFullYear()} MOLAK Eco Printing. All rights reserved. Demo for Drashti Vora.</p>
      </div>
    </footer>
  );
};

export default Footer;
