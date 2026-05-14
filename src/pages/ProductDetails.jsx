import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Ruler, ArrowLeft, Plus, Minus } from 'phosphor-react';
import { useState } from 'react';
import portraitImg from '../assets/vintage_portrait_courtyard_1778762691200.png';
import ProductCard from '../components/ProductCard';
import './ProductDetails.css';

const Accordion = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="vintage-accordion" style={{ borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
      <div 
        className="flex justify-between items-center cursor-pointer" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>{title}</h4>
        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
      </div>
      {isOpen && (
        <div className="mt-sm text-secondary" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)', fontSize: '1.05rem', lineHeight: '1.6' }}>
          {children}
        </div>
      )}
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Mock product
  const product = {
    id,
    name: 'Woven Earth Tunic',
    price: 3200,
    image: portraitImg,
    description: 'An elegant vintage tunic, slowly eco-printed with fallen oak leaves collected from the Maharashtra forests. The process uses no synthetics, ensuring a sustainable and completely unique piece. Baked in the sun to set the tannin imprint permanently.',
    features: ['100% Organic Linen', 'Natural Oak Eco-Print', 'Vintage Relaxed Fit', 'Hand wash cold'],
    artisanNote: "Each piece carries the unique signature of the earth it was pressed in. The tannin leaves an indelible mark that will slowly soften with age, just as nature intended.",
  };

  const relatedProducts = [
    { id: '10', name: 'Sepia Fern Dress', price: 4500, image: portraitImg },
    { id: '11', name: 'Rust Botanical Scarf', price: 1800, image: portraitImg },
  ];

  return (
    <div className="product-details-page">
      <div className="container py-md">
        <Link to="/shop" className="text-btn flex items-center gap-xs text-sm" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
          <ArrowLeft size={16}/> Back to Archive
        </Link>
      </div>

      <div className="product-spread container flex gap-xl items-start mb-xl" style={{ flexWrap: 'wrap' }}>
        
        {/* Left: Constrained Editorial Image */}
        <div className="product-spread-image" style={{ flex: '0 0 45%', minWidth: '300px', maxWidth: '500px', margin: '0 auto' }}>
          <div className="vintage-card p-0" style={{ padding: 4 }}>
            <img src={product.image} alt={product.name} className="img-editorial w-full" style={{ aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
          </div>
          {/* Subtle caption under image */}
          <p className="text-center mt-sm text-secondary" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)', fontSize: '0.9rem' }}>
            Handcrafted in Mumbai. Unique tannin impression.
          </p>
        </div>

        {/* Right: Typography & Details */}
        <div className="product-spread-info" style={{ flex: '1', minWidth: '300px', maxWidth: '600px' }}>
          <div className="mb-md">
            <span className="editorial-kicker">Archive Item No. {id}</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: '1.1', textTransform: 'uppercase', marginBottom: 'var(--space-xs)' }}>
              {product.name}
            </h1>
            <p style={{ fontSize: '1.5rem', fontStyle: 'italic', fontFamily: 'var(--font-heading)', color: 'var(--text-secondary)' }}>
              ₹{product.price.toLocaleString()}
            </p>
          </div>

          <p className="text-secondary mb-lg" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>
            {product.description}
          </p>

          <div className="vintage-card bg-secondary mb-lg" style={{ padding: 'var(--space-md)' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', marginBottom: 'var(--space-xs)' }}>The Artisan's Note</h4>
            <p style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)', color: 'var(--text-secondary)' }}>
              "{product.artisanNote}"
            </p>
          </div>

          <div className="product-form mb-lg" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: 'var(--space-md) 0' }}>
            <div className="flex justify-between items-center mb-md">
              <span style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Select Size</span>
              <button className="text-btn flex items-center gap-xs text-xs" onClick={() => setShowSizeGuide(true)} style={{ textTransform: 'uppercase' }}>
                <Ruler size={14}/> Sizing Ledger
              </button>
            </div>
            <div className="flex gap-sm">
              {['XS', 'S', 'M', 'L'].map(size => (
                <button key={size} className="size-btn">{size}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-md mb-xl">
            <button className="btn-primary flex-1" onClick={() => navigate('/checkout')} style={{ padding: '1rem 2rem', fontSize: '0.85rem' }}>
              Acquire Piece
            </button>
            <button className="btn-secondary flex items-center justify-center px-md" style={{ flex: 'none', width: 'auto' }}>
              <Heart size={20}/>
            </button>
          </div>

          {/* Detailed Accordions */}
          <div className="product-accordions">
            <Accordion title="Composition & Care">
              <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
                {product.features.map((f, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{f}</li>)}
              </ul>
            </Accordion>
            <Accordion title="The Eco-Print Process">
              Leaves are carefully placed on the fabric, tightly bound, and steamed for hours. The natural tannins transfer to the fibers, creating a permanent, organic imprint. No two pieces are alike.
            </Accordion>
            <Accordion title="Shipping & Returns">
              Ships within 3-5 business days from our Mumbai studio. We accept returns within 14 days of delivery. Due to the natural dyeing process, slight color variations are expected.
            </Accordion>
          </div>

        </div>
      </div>

      {/* Related Products */}
      <section className="container py-xl" style={{ borderTop: '1px solid var(--border-color)' }}>
        <h2 className="text-center mb-xl" style={{ fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Similar Archives</h2>
        <div className="products-grid">
          {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="size-modal-overlay flex items-center justify-center" onClick={() => setShowSizeGuide(false)}>
          <div className="vintage-card bg-primary" style={{ backgroundColor: 'var(--bg-primary)', padding: 'var(--space-xl)', maxWidth: '500px', width: '90%' }} onClick={e => e.stopPropagation()}>
            <h3 className="text-center mb-lg" style={{ fontSize: '2rem', textTransform: 'uppercase' }}>Measurements</h3>
            <table className="w-full text-center mb-md" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                  <th className="py-sm" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>Size</th>
                  <th className="py-sm" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>Bust (in)</th>
                  <th className="py-sm" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>Waist (in)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}><td className="py-sm">S</td><td>34</td><td>26</td></tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}><td className="py-sm">M</td><td>36</td><td>28</td></tr>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}><td className="py-sm">L</td><td>38</td><td>30</td></tr>
              </tbody>
            </table>
            <button className="btn-secondary w-full mt-md" onClick={() => setShowSizeGuide(false)}>Close Ledger</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
