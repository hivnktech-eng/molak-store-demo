import { useState } from 'react';
import { MagnifyingGlass } from 'phosphor-react';
import ProductCard from '../components/ProductCard';
import VintageSelect from '../components/VintageSelect';
import productImg from '../assets/product-1.png';
import './Shop.css';

const MOCK_PRODUCTS = Array.from({ length: 8 }).map((_, i) => ({
  id: `${i + 1}`,
  name: `Vintage Eco Item ${i + 1}`,
  price: 2500 + (i * 500),
  image: productImg,
  category: i % 2 === 0 ? 'Dresses' : 'Shirts'
}));

const Shop = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('Sort by: Featured');

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="shop-page container py-lg">
      <div className="shop-header text-center">
        <h1 className="page-title">Shop Our Collection</h1>
        <p className="section-subtitle">Sustainably printed, vintage inspired.</p>
      </div>

      <div className="shop-layout flex gap-xl">
        {/* Filters Sidebar */}
        <aside className="shop-sidebar">
          <h3>Filters</h3>
          <div className="filter-group">
            <h4>Categories</h4>
            <ul>
              <li className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>All Products</li>
              <li className={filter === 'Dresses' ? 'active' : ''} onClick={() => setFilter('Dresses')}>Dresses</li>
              <li className={filter === 'Shirts' ? 'active' : ''} onClick={() => setFilter('Shirts')}>Shirts</li>
              <li>Outerwear</li>
              <li>Accessories</li>
            </ul>
          </div>
          
          <div className="filter-group mt-lg">
            <h4>Material</h4>
            <ul>
              <li><label className="flex items-center gap-sm"><input type="checkbox"/> Organic Cotton</label></li>
              <li><label className="flex items-center gap-sm"><input type="checkbox"/> Linen</label></li>
              <li><label className="flex items-center gap-sm"><input type="checkbox"/> Hemp</label></li>
            </ul>
          </div>

          <div className="filter-group mt-lg">
            <h4>Print Type</h4>
            <ul>
              <li><label className="flex items-center gap-sm"><input type="checkbox"/> Oak Leaf</label></li>
              <li><label className="flex items-center gap-sm"><input type="checkbox"/> Fern</label></li>
              <li><label className="flex items-center gap-sm"><input type="checkbox"/> Eucalyptus</label></li>
            </ul>
          </div>

          <div className="filter-group mt-lg">
            <h4>Price Range</h4>
            <input type="range" min="0" max="10000" className="w-full" />
            <div className="flex justify-between mt-sm text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span>₹0</span>
              <span>₹10,000+</span>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="shop-content flex-col w-full">
          <div className="search-bar mb-md" style={{ position: 'relative' }}>
            <input 
              type="text" 
              className="vintage-input" 
              placeholder="Search vintage eco-prints..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '40px' }}
            />
            <MagnifyingGlass size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          </div>

          <div className="shop-toolbar flex justify-between items-center mb-lg">
            <span>Showing {filteredProducts.length} results</span>
            <VintageSelect 
              options={['Sort by: Featured', 'Sort by: Price (Low to High)', 'Sort by: Price (High to Low)']}
              value={sortOption}
              onChange={setSortOption}
              className="w-full"
              style={{ maxWidth: '250px' }}
            />
          </div>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
