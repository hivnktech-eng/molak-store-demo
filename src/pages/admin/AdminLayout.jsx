import { Outlet, Link, useLocation } from 'react-router-dom';
import { SquaresFour, Users, Tag, Ticket, Article, NewspaperClipping, SignOut } from 'phosphor-react';
import './Admin.css';

const AdminLayout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/admin', name: 'Dashboard', icon: <SquaresFour size={20} /> },
    { path: '/admin/users', name: 'Manage Users', icon: <Users size={20} /> },
    { path: '/admin/products', name: 'Manage Products', icon: <Tag size={20} /> },
    { path: '/admin/offers', name: 'Offers & Coupons', icon: <Ticket size={20} /> },
    { path: '/admin/blogs', name: 'Blogs & News', icon: <Article size={20} /> },
  ];

  return (
    <div className="admin-container">
      <aside className="admin-sidebar flex-col">
        <div className="admin-brand">
          <Link to="/">MOLAK</Link>
          <span>Admin Portal</span>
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
          <Link to="/" className="admin-nav-item flex items-center gap-sm" style={{ color: 'var(--error-color)' }}>
            <SignOut size={20} /> Exit Admin
          </Link>
        </div>
      </aside>
      
      <main className="admin-main">
        <header className="admin-header flex justify-between items-center mb-xl">
          <h2>Welcome back, Drashti</h2>
          <div className="admin-profile">
            <span>Admin</span>
            <div className="admin-avatar">D</div>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
