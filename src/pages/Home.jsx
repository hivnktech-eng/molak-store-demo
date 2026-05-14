import { Link } from 'react-router-dom';
import { ArrowRight } from 'phosphor-react';
import portraitImg from '../assets/vintage_portrait_courtyard_1778762691200.png';
import flatlayImg from '../assets/vintage_flatlay_leaves_1778762709193.png';
import linenImg from '../assets/vintage_linen_close_1778762675663.png';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page-editorial">
      {/* Editorial Hero Section */}
      <section className="editorial-hero container flex items-center justify-between py-xl">
        <div className="hero-typography">
          <span className="editorial-kicker">Vol. 01 — Mumbai, India</span>
          <h1 className="editorial-title">
            Woven <br/>
            <span className="italic-accent">in</span> Earth.
          </h1>
          <p className="editorial-body">
            A return to slow fashion. Using naturally foraged fallen leaves, we bake the Indian sun and earth directly into organic linen. Every garment is a living journal of the soil it came from.
          </p>
          <div className="hero-actions mt-lg">
            <Link to="/shop" className="btn-primary">Explore Collection</Link>
          </div>
        </div>
        <div className="hero-image-frame vintage-card">
          <img src={portraitImg} alt="MOLAK Vintage Fashion" className="img-editorial" />
          <div className="frame-caption">Autumn / Winter Archive</div>
        </div>
        <div className="editorial-overlap" style={{ top: '10%', right: '5%' }}>MOLAK</div>
      </section>

      {/* Collage Section */}
      <section className="collage-section container py-xl">
        <div className="collage-grid">
          <div className="collage-item collage-text">
            <h2 style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>The <br/>Process.</h2>
            <p className="text-secondary">
              No synthetics. No mass production. We meticulously press eucalyptus, oak, and ferns between natural fibers. Bound tightly and steamed, the leaves release their natural tannins, leaving a permanent sepia imprint.
            </p>
            <Link to="/about" className="btn-secondary mt-md inline-block">Read the Manifesto</Link>
          </div>
          
          <div className="collage-item collage-img-1 vintage-card">
            <img src={flatlayImg} alt="Botanicals" className="img-editorial" />
            <span className="collage-caption">Foraged Botanicals</span>
          </div>

          <div className="collage-item collage-img-2 vintage-card">
            <img src={linenImg} alt="Linen Detail" className="img-editorial" />
            <span className="collage-caption">Sepia Tannin Imprint</span>
          </div>
        </div>
      </section>

      {/* Featured Collection - Editorial Style */}
      <section className="featured-editorial py-xl" style={{ borderTop: '2px solid var(--border-color)', borderBottom: '2px solid var(--border-color)' }}>
        <div className="container">
          <div className="flex justify-between items-center mb-xl">
            <h2 style={{ fontSize: '3rem', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: 1 }}>Curated<br/>Pieces</h2>
            <Link to="/shop" className="text-btn flex items-center gap-xs" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
              View Archive <ArrowRight />
            </Link>
          </div>
          
          <div className="curated-grid">
            {/* Massive Featured Item - Constrained */}
            <div className="curated-featured vintage-card p-0 mb-lg" style={{ maxWidth: '800px', margin: '0 auto var(--space-lg)' }}>
              <Link to="/product/1">
                <img src={portraitImg} alt="Product" className="img-editorial w-full" style={{ maxHeight: '500px', objectFit: 'cover', display: 'block' }} />
                <div className="p-md bg-primary flex justify-between items-end" style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                  <div>
                    <span className="editorial-kicker" style={{ border: 'none', marginBottom: 0 }}>Exhibition Piece 01</span>
                    <h3 style={{ fontSize: '1.75rem', marginTop: '0.25rem' }}>Woven Earth Tunic</h3>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontFamily: 'var(--font-heading)', fontSize: '1.25rem' }}>₹3,200</p>
                </div>
              </Link>
            </div>

            {/* Smaller Items */}
            <div className="flex gap-lg justify-center" style={{ flexWrap: 'wrap' }}>
              {[2, 3].map((i) => (
                <div key={i} className="editorial-product-card" style={{ width: '280px' }}>
                  <Link to={`/product/${i}`}>
                    <div className="vintage-card p-0 mb-sm" style={{ padding: 0 }}>
                      <img src={linenImg} alt="Product" className="img-editorial" style={{ aspectRatio: '3/4', objectFit: 'cover', width: '100%', display: 'block' }} />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Sepia Botanica Item {i}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>₹{2500 + (i * 450)}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Massive Footer Typographic Break */}
      <div className="container py-xl text-center" style={{ overflow: 'hidden' }}>
        <h2 style={{ fontSize: '10vw', opacity: 0.05, lineHeight: 0.8, whiteSpace: 'nowrap' }}>NATURE'S IMPRINT</h2>
      </div>
    </div>
  );
};

export default Home;
