import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { conversationsAPI } from '../services/api';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  useEffect(() => {
    if (!user?.id) {
      setUnreadCount(0);
      return;
    }

    let cancelled = false;
    const refresh = async () => {
      try {
        const conversations = await conversationsAPI.getForUser(user.id);
        const total = (conversations || []).reduce((sum, c) => sum + (Number(c.unread_count) || 0), 0);
        if (!cancelled) setUnreadCount(total);
      } catch {
        if (!cancelled) setUnreadCount(0);
      }
    };

    refresh();
    const timer = setInterval(refresh, 5000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [user?.id]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/home');
  };

  const closeDD = () => setDropdownOpen(false);

  return (
    <nav className="nav">
      <div className="nav-container">
        <Link to="/home" className="logo">
          <span className="logo-icon">◆</span>
          <span className="logo-text">BrickBase</span>
        </Link>

        <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>

        <ul className={`nav-links${mobileOpen ? ' mobile-open' : ''}`}>
          <li><NavLink to="/home" onClick={() => setMobileOpen(false)}>Home</NavLink></li>
          <li><NavLink to="/properties" onClick={() => setMobileOpen(false)}>Properties</NavLink></li>
          <li><NavLink to="/professionals" onClick={() => setMobileOpen(false)}>Professionals</NavLink></li>
          <li><NavLink to="/services" onClick={() => setMobileOpen(false)}>Services</NavLink></li>
        </ul>

        <div className="nav-right">
          {!user ? (
            <>
              <Link to="/post-property" className="btn-nav-post">Post Property</Link>
              <Link to="/login" className="btn-primary">Get Started</Link>
            </>
          ) : (
            <>
              <Link to="/post-property" className="btn-nav-post">+ Post Property</Link>
              <Link to="/messages" className="btn-nav-post btn-nav-messages" style={{ position: 'relative' }}>
                Messages
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: -8,
                    right: -10,
                    background: 'linear-gradient(135deg,#e74c3c,#c0392b)',
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: 999,
                    minWidth: 18,
                    textAlign: 'center',
                    lineHeight: 1.4
                  }}>
                    {unreadCount}
                  </span>
                )}
              </Link>
              <div className="nav-profile" ref={profileRef}>
                <button
                  className="nav-profile-trigger"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  aria-expanded={dropdownOpen}
                >
                  <span className="nav-avatar">{(user.name || 'U')[0].toUpperCase()}</span>
                  <span className="nav-user-name">{user.name || user.email}</span>
                  <span className="nav-dropdown-arrow">▼</span>
                </button>
                <div className={`nav-dropdown${dropdownOpen ? ' is-open' : ''}`}>
                  <div className="nav-dropdown-header">
                    <span className="nav-dropdown-avatar">{(user.name || 'U')[0].toUpperCase()}</span>
                    <div className="nav-dropdown-user">
                      <span className="nav-dropdown-name">{user.name || 'User'}</span>
                      <span className="nav-dropdown-email">{user.email || ''}</span>
                    </div>
                  </div>
                  <div className="nav-dropdown-divider" />
                  <Link to="/dashboard" onClick={closeDD}><span className="nav-dd-icon">📊</span> My Dashboard</Link>
                  <Link to="/messages" onClick={closeDD}><span className="nav-dd-icon">💬</span> Messages {unreadCount > 0 ? `(${unreadCount})` : ''}</Link>
                  <Link to="/post-property" onClick={closeDD}><span className="nav-dd-icon">📝</span> Submit Property</Link>
                  <Link to="/manage-listing" onClick={closeDD}><span className="nav-dd-icon">🏠</span> Manage Listing</Link>
                  <Link to="/property-leads" onClick={closeDD}><span className="nav-dd-icon">📈</span> Property Leads</Link>
                  <div className="nav-dropdown-divider" />
                  <Link to="/profile" onClick={closeDD}><span className="nav-dd-icon">👤</span> View Profile</Link>
                  <Link to="/settings" onClick={closeDD}><span className="nav-dd-icon">🔒</span> Change Password</Link>
                  <div className="nav-dropdown-divider" />
                  <button className="nav-dropdown-logout" onClick={handleLogout}><span className="nav-dd-icon">🚪</span> Logout</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
