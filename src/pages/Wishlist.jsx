import ProductCard from '../components/ProductCard';
import productImg from '../assets/product-1.png';

const Wishlist = () => {
  const MOCK_FAVORITES = [
    { id: '1', name: 'Vintage Oak Leaf Shirt', price: 85.00, image: productImg },
    { id: '4', name: 'Rust Botanical Scarf', price: 45.00, image: productImg },
  ];

  return (
    <div className="container" style={{ padding: 'var(--space-xl) var(--space-md)' }}>
      <div className="text-center mb-xl">
        <h1 className="page-title">Your Wishlist</h1>
        <p className="section-subtitle">Items you've fallen in love with.</p>
      </div>

      {MOCK_FAVORITES.length > 0 ? (
        <div className="products-grid">
          {MOCK_FAVORITES.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center vintage-card p-xl">
          <p className="text-secondary">Your wishlist is currently empty.</p>
        </div>
      )}
    </div>
  );
};
export default Wishlist;
