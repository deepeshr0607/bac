import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { savedCount } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const isProfessional = user?.role === 'professional';

  const LINKS = [
    { path: '/dashboard', icon: '📊', label: 'My Dashboard' },
    { path: '/post-property', icon: '📝', label: 'Submit Property' },
    { path: '/saved-properties', icon: '❤️', label: 'Saved Properties', badge: savedCount > 0 ? savedCount : null },
    { path: '/manage-listing', icon: '🏠', label: 'Manage Listing' },
    { path: '/property-leads', icon: '📈', label: 'Property Leads' },
    ...(isProfessional ? [{ path: '/edit-professional-profile', icon: '👷', label: 'Professional Profile' }] : []),
    { path: '/profile', icon: '👤', label: 'View Profile' },
    { path: '/settings', icon: '🔒', label: 'Change Password' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/home');
  };

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-section">
        <div className="user-profile">
          <div className="user-avatar">
            <span className="user-avatar-initial">{(user?.name || 'U')[0].toUpperCase()}</span>
          </div>
          <h3>{user?.name || 'User'}</h3>
          <p>{user?.email || ''}</p>
          {isProfessional && <span className="sidebar-role-badge">👷 Professional</span>}
        </div>
      </div>
      <nav className="sidebar-nav">
        {LINKS.map(l => (
          <motion.div key={l.path} whileHover={{ x: 4 }} transition={{ duration: 0.15 }}>
            <Link
              to={l.path}
              className={`sidebar-link${location.pathname === l.path ? ' active' : ''}`}
            >
              <span className="link-icon">{l.icon}</span>
              <span>{l.label}</span>
              {l.badge && <span className="sidebar-badge">{l.badge}</span>}
            </Link>
          </motion.div>
        ))}
        <div className="sidebar-divider" />
        <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.15 }}>
          <button className="sidebar-link sidebar-logout" onClick={handleLogout}>
            <span className="link-icon">🚪</span>
            <span>Logout</span>
          </button>
        </motion.div>
      </nav>
    </aside>
  );
}
