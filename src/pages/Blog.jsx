import heroImg from '../assets/hero.png';

const Blog = () => {
  const MOCK_POSTS = [
    { id: 1, title: 'The Magic of Oak Leaves', date: 'October 12, 2026', desc: 'Discover how fallen oak leaves create the deepest, most complex sepia tones in our autumn collection.', image: heroImg },
    { id: 2, title: 'Why Slow Fashion Matters', date: 'September 28, 2026', desc: 'A look into our production process and why taking our time results in garments that last a lifetime.', image: heroImg },
    { id: 3, title: 'Foraging Guide for Beginners', date: 'September 15, 2026', desc: 'Want to try eco-printing at home? Here is how to responsibly forage for tannin-rich leaves.', image: heroImg },
  ];

  return (
    <div className="container mt-xl mb-xl">
      <div className="text-center mb-xl">
        <h1 className="page-title">Journal & News</h1>
        <p className="section-subtitle">Stories from the studio, sustainability, and nature.</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
        {MOCK_POSTS.map(post => (
          <div key={post.id} className="vintage-card flex-col" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ height: '200px', overflow: 'hidden' }}>
              <img src={post.image} alt={post.title} className="w-full h-full img-vintage" style={{ objectFit: 'cover' }} />
            </div>
            <div className="p-md" style={{ padding: 'var(--space-md)' }}>
              <p className="text-sm mb-xs" style={{ color: 'var(--accent-secondary)' }}>{post.date}</p>
              <h3 className="mb-sm" style={{ fontFamily: 'var(--font-heading)' }}>{post.title}</h3>
              <p className="text-secondary mb-md" style={{ fontSize: '0.95rem' }}>{post.desc}</p>
              <button className="text-btn">Read Article &rarr;</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Blog;
