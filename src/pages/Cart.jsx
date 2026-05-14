import { Link } from 'react-router-dom';
import { Trash } from 'phosphor-react';
import productImg from '../assets/product-1.png';

const Cart = () => {
  return (
    <div className="container" style={{ padding: 'var(--space-xl) var(--space-md)' }}>
      <h1 className="page-title">Your Cart</h1>
      
      <div className="flex gap-xl" style={{ marginTop: 'var(--space-xl)' }}>
        <div className="cart-items flex-col gap-md" style={{ flex: 2 }}>
          <div className="vintage-card flex justify-between items-center">
            <div className="flex items-center gap-md">
              <img src={productImg} alt="Product" style={{ width: 80, height: 100, objectFit: 'cover' }} className="img-vintage"/>
              <div>
                <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem' }}>Vintage Oak Leaf Shirt</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Size: S</p>
                <p style={{ color: 'var(--text-secondary)' }}>₹3,200</p>
              </div>
            </div>
            <div className="flex items-center gap-md">
              <div className="qty-controls flex items-center">
                <button className="qty-btn">-</button>
                <span className="qty-val">1</span>
                <button className="qty-btn">+</button>
              </div>
              <button className="text-btn" style={{ color: 'var(--error-color)' }}><Trash size={24} /></button>
            </div>
          </div>
        </div>

        <div className="cart-summary vintage-card" style={{ flex: 1, height: 'fit-content' }}>
          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>Order Summary</h3>
          <div className="flex justify-between mb-sm text-secondary">
            <span>Subtotal</span>
            <span>₹3,200</span>
          </div>
          <div className="flex justify-between mb-sm text-secondary">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="flex justify-between mt-md pt-sm font-bold" style={{ borderTop: '1px solid var(--border-color)', fontSize: '1.2rem' }}>
            <span>Total</span>
            <span>₹3,200</span>
          </div>
          
          <Link to="/checkout" className="btn-primary w-full text-center mt-lg" style={{ display: 'block' }}>Proceed to Checkout</Link>
          <Link to="/shop" className="text-btn w-full text-center mt-sm" style={{ display: 'block', color: 'var(--text-secondary)' }}>Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};
export default Cart;
