import flatlayImg from '../assets/vintage_flatlay_leaves_1778762709193.png';
import linenImg from '../assets/vintage_linen_close_1778762675663.png';
import portraitImg from '../assets/vintage_portrait_courtyard_1778762691200.png';

const About = () => {
  return (
    <div className="about-page container py-xl">
      <div className="page-header text-center mb-xl">
        <h1 className="page-title">The Manifesto</h1>
        <p className="section-subtitle">Born in Mumbai. Rooted in Nature.</p>
      </div>

      {/* Editorial Spread 1 */}
      <section className="about-editorial flex gap-xl items-center mb-xl" style={{ flexWrap: 'wrap' }}>
        <div className="editorial-text flex-1" style={{ minWidth: '300px' }}>
          <span className="editorial-kicker">01 — Philosophy</span>
          <h2 style={{ fontSize: '3.5rem', marginBottom: 'var(--space-md)' }}>The Art of Slow Fashion.</h2>
          <p className="mb-md" style={{ color: 'var(--text-secondary)' }}>
            MOLAK was founded with a singular vision: to revive the ancient, slow art of natural dyeing and eco-printing, bringing it into the modern wardrobe.
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            From our sun-drenched studio in Bandra, Mumbai, we carefully forage fallen leaves—Eucalyptus, Ferns, and Oak—and gently press them into organic fabrics. The result is a sepia-toned, living imprint of nature that fades and ages beautifully with you.
          </p>
        </div>
        <div className="editorial-image flex-1 vintage-card p-0" style={{ minWidth: '300px', padding: 0 }}>
          <img src={linenImg} alt="Studio Process" className="img-editorial w-full" style={{ maxHeight: '600px', objectFit: 'cover' }} />
        </div>
      </section>

      {/* Editorial Spread 2 (Reversed) */}
      <section className="about-editorial flex gap-xl items-center mb-xl" style={{ flexWrap: 'wrap-reverse', marginTop: 'var(--space-xl)' }}>
        <div className="editorial-image flex-1 vintage-card p-0" style={{ minWidth: '300px', padding: 0 }}>
          <img src={flatlayImg} alt="Botanicals" className="img-editorial w-full" style={{ maxHeight: '600px', objectFit: 'cover' }} />
        </div>
        <div className="editorial-text flex-1" style={{ minWidth: '300px', paddingLeft: 'var(--space-lg)' }}>
          <span className="editorial-kicker">02 — Practice</span>
          <h2 style={{ fontSize: '3.5rem', marginBottom: 'var(--space-md)' }}>Zero Toxins.<br/>Sun Baked.</h2>
          <p className="mb-md" style={{ color: 'var(--text-secondary)' }}>
            We reject synthetic chemicals. Our fabrics bake in the Indian sun, permanently setting the tannin dyes. Every leaf is ethically gathered, ensuring zero harm to the environment.
          </p>
          <blockquote style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', borderLeft: '2px solid var(--accent-primary)', paddingLeft: '1rem', marginTop: 'var(--space-md)' }}>
            "We don't create fashion; we document nature's fading beauty on cloth."
          </blockquote>
        </div>
      </section>

    </div>
  );
};

export default About;
