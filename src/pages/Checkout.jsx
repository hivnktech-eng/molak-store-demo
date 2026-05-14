import { Link } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  return (
    <div className="container checkout-page flex gap-xl" style={{ padding: 'var(--space-xl) var(--space-md)' }}>
      <div className="checkout-form-section flex-col gap-lg" style={{ flex: 2 }}>
        <div className="vintage-card">
          <h2 className="mb-md" style={{ fontFamily: 'var(--font-heading)' }}>Shipping Address</h2>
          <form className="flex-col gap-sm">
            <div className="flex gap-md w-full">
              <input type="text" className="vintage-input" placeholder="First Name" />
              <input type="text" className="vintage-input" placeholder="Last Name" />
            </div>
            <input type="text" className="vintage-input" placeholder="Address" />
            <input type="text" className="vintage-input" placeholder="Apartment, suite, etc. (optional)" />
            <div className="flex gap-md w-full">
              <input type="text" className="vintage-input" placeholder="City" defaultValue="Mumbai" />
              <input type="text" className="vintage-input" placeholder="State/Province" defaultValue="Maharashtra" />
              <input type="text" className="vintage-input" placeholder="PIN Code" defaultValue="400050" />
            </div>
          </form>
        </div>

        <div className="vintage-card">
          <h2 className="mb-md" style={{ fontFamily: 'var(--font-heading)' }}>Payment Information</h2>
          <p className="text-secondary mb-md">Mock payment interface for demo purposes.</p>
          <form className="flex-col gap-sm">
            <input type="text" className="vintage-input" placeholder="Card Number" />
            <div className="flex gap-md w-full">
              <input type="text" className="vintage-input" placeholder="MM/YY" />
              <input type="text" className="vintage-input" placeholder="CVC" />
            </div>
            <input type="text" className="vintage-input" placeholder="Name on Card" />
          </form>
        </div>
      </div>

      <div className="checkout-summary vintage-card" style={{ flex: 1, height: 'fit-content' }}>
        <h3 className="mb-md" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-sm)' }}>Order Summary</h3>
        <div className="flex justify-between mb-sm text-secondary">
          <span>Subtotal</span>
          <span>₹3,200</span>
        </div>
        <div className="flex justify-between mb-sm text-secondary">
          <span>Shipping</span>
          <span>₹150</span>
        </div>
        <div className="flex justify-between mt-md pt-sm font-bold" style={{ borderTop: '1px solid var(--border-color)', fontSize: '1.2rem' }}>
          <span>Total</span>
          <span>₹3,350</span>
        </div>
        
        <button className="btn-primary w-full text-center mt-lg">Complete Order</button>
        <Link to="/cart" className="text-btn w-full text-center mt-sm" style={{ display: 'block', color: 'var(--text-secondary)' }}>Return to Cart</Link>
      </div>
    </div>
  );
};
export default Checkout;
