import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { myListingsAPI, professionalLeadsAPI } from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [proLeads, setProLeads] = useState([]);
  const [loadingProLeads, setLoadingProLeads] = useState(false);

  useEffect(() => {
    myListingsAPI.getAll().then(setListings);
  }, []);

  useEffect(() => {
    if (user?.role !== 'professional') return;
    setLoadingProLeads(true);
    professionalLeadsAPI
      .getMy()
      .then((data) => setProLeads(Array.isArray(data) ? data : []))
      .finally(() => setLoadingProLeads(false));
  }, [user?.role]);

  if (!user) return <Navigate to="/login" replace />;

  const activeCount = listings.filter(l => l.status === 'Active').length;
  const totalViews = listings.length * 42; // placeholder
  const totalLeads = listings.length * 7;  // placeholder

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <Sidebar />
        <main className="dashboard-main">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="dashboard-header">
              <div>
                <h1>Welcome back, {user.name || 'User'}!</h1>
                <p>Here's an overview of your property listings</p>
              </div>
              <Link to="/post-property" className="btn-primary">+ Submit Property</Link>
            </div>

            {/* Stats */}
            <div className="stats-grid">
              {[
                { icon: '🏠', value: listings.length, label: 'Total Listings', trend: 'All time', trendClass: 'up' },
                { icon: '✅', value: activeCount, label: 'Active Listings', trend: 'Currently live', trendClass: 'up' },
                { icon: '👁️', value: totalViews, label: 'Total Views', trend: 'This month', trendClass: 'up' },
                { icon: '📞', value: totalLeads, label: 'Property Leads', trend: 'This month', trendClass: 'up' },
              ].map((s, i) => (
                <motion.div key={i} className="stat-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <div className="stat-header">
                    <span className="stat-icon">{s.icon}</span>
                    <span className={`stat-trend ${s.trendClass}`}>{s.trend}</span>
                  </div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="dashboard-section">
              <div className="section-header-dash"><h2>Quick Actions</h2></div>
              <div className="quick-actions-grid">
                {[
                  { icon: '📝', title: 'Submit Property', desc: 'List a new property for sale or rent', link: '/post-property' },
                  { icon: '🏠', title: 'Manage Listings', desc: 'Edit, pause, or remove your properties', link: '/manage-listing' },
                  { icon: '📈', title: 'View Leads', desc: 'Check inquiries from potential buyers', link: '/property-leads' },
                  { icon: '👤', title: 'Edit Profile', desc: 'Update your account information', link: '/profile' },
                ].map((a, i) => (
                  <motion.div key={i} whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,.1)' }} transition={{ duration: 0.2 }}>
                    <Link to={a.link} className="quick-action-card">
                      <span className="quick-action-icon">{a.icon}</span>
                      <h3>{a.title}</h3>
                      <p>{a.desc}</p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Listings */}
            <div className="dashboard-section">
              <div className="section-header-dash">
                <h2>Recent Listings</h2>
                <Link to="/manage-listing" className="btn-outline-small">View All</Link>
              </div>
              {listings.length === 0 ? (
                <div className="dashboard-empty-state">
                  <div className="empty-icon">🏠</div>
                  <h3>No listings yet</h3>
                  <p>Start by posting your first property to reach thousands of buyers.</p>
                  <Link to="/post-property" className="btn-primary-small">+ Submit Your First Property</Link>
                </div>
              ) : (
                <div className="listings-table">
                  <div className="listings-table-header">
                    <span>Property</span>
                    <span>Price</span>
                    <span>Status</span>
                    <span>Date</span>
                  </div>
                  {listings.slice(0, 5).map((l, i) => (
                    <div key={i} className="listings-table-row">
                      <div className="listing-info">
                        <strong>{l.title || l.property_type || 'Property'}</strong>
                        <span className="listing-location">📍 {l.locality ? `${l.locality}, ${l.city}` : l.location || '—'}</span>
                      </div>
                      <span className="listing-price">{l.price ? `₹${l.price}` : '—'}</span>
                      <span className={`status-badge status-${(l.status || 'active').toLowerCase()}`}>{l.status || 'Active'}</span>
                      <span className="listing-date">{l.created_at ? new Date(l.created_at).toLocaleDateString('en-IN') : '—'}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="dashboard-section">
              <div className="section-header-dash"><h2>Recent Activity</h2></div>
              <div className="activity-list">
                {listings.length > 0 ? (
                  listings.slice(0, 4).map((l, i) => (
                    <div key={i} className="activity-item">
                      <div className="activity-icon">🏠</div>
                      <div className="activity-content">
                        <p>Property listed: <strong>{l.title || l.property_type || 'Property'}</strong></p>
                        <span className="activity-time">{l.created_at ? new Date(l.created_at).toLocaleDateString('en-IN') : 'Recently'}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="activity-item">
                    <div className="activity-icon">👋</div>
                    <div className="activity-content">
                      <p>Welcome to BrickBase! Start by submitting your first property.</p>
                      <span className="activity-time">Just now</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Professional Leads */}
            {user?.role === 'professional' && (
              <div className="dashboard-section">
                <div className="section-header-dash">
                  <h2>Professional Leads</h2>
                </div>
                {loadingProLeads ? (
                  <div className="dashboard-empty">Loading leads…</div>
                ) : proLeads.length === 0 ? (
                  <div className="dashboard-empty-state">
                    <div className="empty-icon">📩</div>
                    <h3>No enquiries yet</h3>
                    <p>When someone sends an enquiry to your professional profile, it will appear here.</p>
                  </div>
                ) : (
                  <div className="leads-table">
                    <div className="leads-header">
                      <span>Name</span>
                      <span>Phone</span>
                      <span>Message</span>
                      <span>Date</span>
                      <span>Action</span>
                    </div>
                    {proLeads.map((l) => (
                      <div key={l.id} className="leads-row">
                        <div className="lead-info">
                          <strong>{l.name}</strong>
                        </div>
                        <div className="lead-prop">
                          <span className="lead-sub">📞 {l.phone}</span>
                        </div>
                        <span className="lead-time">{l.message || '—'}</span>
                        <span className="lead-time">{l.created_at ? new Date(l.created_at).toLocaleDateString('en-IN') : '—'}</span>
                        <div className="lead-actions">
                          {l.sender_id ? (
                            <Link to={`/messages?user=${l.sender_id}`} className="btn-primary-small">
                              Reply
                            </Link>
                          ) : (
                            <span className="lead-hint">No user account</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </>
  );
}
