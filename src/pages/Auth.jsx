import { Link } from 'react-router-dom';
import './Auth.css';

const Auth = () => {
  return (
    <div className="auth-page py-xl container">
      <div className="text-center mb-xl">
        <h1 className="page-title">Client Access</h1>
        <p className="section-subtitle">Enter the archives.</p>
      </div>

      <div className="auth-split-layout flex gap-xl justify-center items-stretch" style={{ flexWrap: 'wrap' }}>
        
        {/* Sign In Side */}
        <div className="auth-card vintage-card flex-1" style={{ maxWidth: '500px' }}>
          <div className="text-center mb-lg">
            <h2 style={{ fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Sign In</h2>
          </div>
          
          <form className="flex-col gap-lg">
            <div>
              <label className="text-sm block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
              <input type="email" name="email" className="vintage-input" placeholder="Your Email" required />
            </div>
            <div>
              <label className="text-sm block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Password</label>
              <input type="password" name="password" className="vintage-input" placeholder="••••••••" required />
            </div>
            <div className="flex justify-between items-center text-sm" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>
              <label className="flex items-center gap-xs"><input type="checkbox"/> Remember Me</label>
              <Link to="#">Forgot Password?</Link>
            </div>
            <button type="submit" className="btn-primary w-full mt-md">Enter</button>
          </form>

          <div className="demo-logins mt-xl pt-lg" style={{ borderTop: '1px solid var(--border-color)' }}>
            <p className="text-center text-sm mb-md text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Demo Access</p>
            <div className="flex gap-md">
              <Link to="/profile" className="btn-secondary flex-1 text-center">User</Link>
              <Link to="/admin" className="btn-secondary flex-1 text-center">Admin</Link>
            </div>
          </div>
        </div>

        {/* Sign Up Side */}
        <div className="auth-card vintage-card flex-1" style={{ maxWidth: '500px', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="text-center mb-lg">
            <h2 style={{ fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Register</h2>
          </div>
          
          <form className="flex-col gap-lg">
            <div>
              <label className="text-sm block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Full Name</label>
              <input type="text" name="name" className="vintage-input" placeholder="Jane Doe" required />
            </div>
            <div>
              <label className="text-sm block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
              <input type="email" name="email" className="vintage-input" placeholder="jane@example.com" required />
            </div>
            <div>
              <label className="text-sm block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Password</label>
              <input type="password" name="password" className="vintage-input" placeholder="••••••••" required />
            </div>
            <button type="button" className="btn-primary w-full mt-md">Create Account</button>
          </form>
          <p className="text-center text-sm mt-lg text-secondary" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>
            By creating an account, you agree to our Terms of Service.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Auth;
