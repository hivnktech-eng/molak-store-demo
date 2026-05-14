import { Outlet, Link, useLocation } from 'react-router-dom';
import { User, Package, MapPin, Heart, SignOut } from 'phosphor-react';
import '../pages/admin/Admin.css';

const UserProfile = () => {
  const location = useLocation();

  const navItems = [
    { path: '/profile', name: 'My Profile', icon: <User size={20} /> },
    { path: '/profile/orders', name: 'My Orders', icon: <Package size={20} /> },
    { path: '/wishlist', name: 'Wishlist', icon: <Heart size={20} /> },
    { path: '/profile/addresses', name: 'Saved Addresses', icon: <MapPin size={20} /> },
  ];

  return (
    <div className="admin-container">
      <aside className="admin-sidebar flex-col">
        <div className="admin-brand">
          <Link to="/">MOLAK</Link>
          <span>My Account</span>
        </div>
        
        <nav className="admin-nav flex-1">
          {navItems.map(item => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`admin-nav-item flex items-center gap-sm ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>

        <div className="admin-footer">
          <Link to="/auth" className="admin-nav-item flex items-center gap-sm" style={{ color: 'var(--error-color)' }}>
            <SignOut size={20} /> Log Out
          </Link>
        </div>
      </aside>
      
      <main className="admin-main">
        <header className="admin-header flex justify-between items-center mb-xl">
          <h2>Welcome, Jane Doe</h2>
        </header>

        <div className="vintage-card">
          <h3 className="mb-md" style={{ fontFamily: 'var(--font-heading)' }}>Account Details</h3>
          <form className="flex-col gap-sm" style={{ maxWidth: '500px' }}>
            <label className="text-sm text-secondary">Full Name</label>
            <input type="text" className="vintage-input" defaultValue="Jane Doe" />
            
            <label className="text-sm text-secondary mt-sm">Email Address</label>
            <input type="email" className="vintage-input" defaultValue="user@molak.com" />
            
            <label className="text-sm text-secondary mt-sm">Phone Number</label>
            <input type="text" className="vintage-input" placeholder="+1 (555) 000-0000" />
            
            <button type="button" className="btn-primary mt-lg" style={{ width: 'fit-content' }}>Save Changes</button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default UserProfile;
