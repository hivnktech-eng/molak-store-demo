import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'phosphor-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="editorial-product-card">
      <div className="vintage-card p-0 mb-sm" style={{ padding: 0, position: 'relative' }}>
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="img-editorial" style={{ aspectRatio: '3/4', objectFit: 'cover', width: '100%', display: 'block' }} />
        </Link>
        <span className="product-category" style={{
          position: 'absolute', top: '10px', right: '10px', 
          backgroundColor: 'var(--bg-primary)', padding: '2px 8px', 
          fontSize: '0.75rem', textTransform: 'uppercase', border: '1px solid var(--border-color)',
          fontFamily: 'var(--font-heading)'
        }}>{product.category || 'Eco-Print'}</span>
      </div>
      <div className="product-info mt-sm flex justify-between items-start">
        <div>
          <h3 className="product-title" style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="product-price" style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>
            ₹{product.price.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-sm">
          <button className="text-btn" title="Add to Wishlist" style={{ color: 'var(--text-secondary)' }}><Heart size={20} /></button>
          <button className="text-btn" title="Add to Cart" style={{ color: 'var(--text-secondary)' }}><ShoppingCart size={20} /></button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
