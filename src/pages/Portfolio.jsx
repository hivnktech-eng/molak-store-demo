import flatlayImg from '../assets/vintage_flatlay_leaves_1778762709193.png';
import linenImg from '../assets/vintage_linen_close_1778762675663.png';
import portraitImg from '../assets/vintage_portrait_courtyard_1778762691200.png';
import './Portfolio.css';

const Portfolio = () => {
  const images = [portraitImg, flatlayImg, linenImg, portraitImg, linenImg, flatlayImg, linenImg, portraitImg, flatlayImg];

  return (
    <div className="portfolio-page container py-xl">
      <div className="page-header text-center mb-xl">
        <h1 className="page-title">Gallery & Archives</h1>
        <p className="section-subtitle">A visual journal of our past works and unique prints.</p>
      </div>

      <div className="masonry-grid">
        {images.map((imgSrc, i) => (
          <div key={i} className={`masonry-item item-${i} vintage-card p-0`} style={{ padding: 0 }}>
            <img src={imgSrc} alt="Gallery Archive" className="img-editorial" />
            <div className="masonry-overlay">
              <span>Archive Vol. {2022 + (i % 3)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
