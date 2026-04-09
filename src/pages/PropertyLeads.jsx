import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { enquiriesAPI } from '../services/api';

export default function PropertyLeads() {
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    enquiriesAPI.getMyEnquiries().then((data) => setLeads(Array.isArray(data) ? data : []));
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <Sidebar />
        <main className="dashboard-main">
          <div className="dashboard-header">
            <div>
              <h1>Property Leads</h1>
              <p>Enquiries received for your properties</p>
            </div>
          </div>

          <div className="dashboard-section">
            {leads.length === 0 ? (
              <div className="dashboard-empty-state">
                <div className="empty-icon">📩</div>
                <h3>No leads yet</h3>
                <p>When someone enquires about your listings, they will appear here.</p>
              </div>
            ) : (
              <div className="leads-table">
                <div className="leads-header">
                  <span>Lead</span>
                  <span>Property</span>
                  <span>Time</span>
                  <span>Action</span>
                </div>
                {leads.map((l) => (
                  <div key={l.id} className="leads-row">
                    <div className="lead-info">
                      <strong>{l.name}</strong>
                      <span className="lead-sub">📞 {l.phone}</span>
                      {l.message && <span className="lead-sub">💬 {l.message}</span>}
                    </div>
                    <div className="lead-prop">
                      <strong>{l.property_title || 'Property'}</strong>
                      <span className="lead-sub">{l.property_city || ''}</span>
                    </div>
                    <span className="lead-time">{l.created_at ? new Date(l.created_at).toLocaleString('en-IN') : '—'}</span>
                    <div className="lead-actions">
                      {l.user_id ? (
                        <button
                          className="btn-primary-small"
                          onClick={() => navigate(`/messages?user=${l.user_id}&property=${l.property_id}`)}
                        >
                          Reply
                        </button>
                      ) : (
                        <span className="lead-hint">Login required to chat</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}

