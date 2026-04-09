import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MultiStepForm from '../components/postProperty/MultiStepForm';
import { useAuth } from '../context/AuthContext';
import { propertiesAPI } from '../services/api';

export default function PostProperty() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!user) return <Navigate to="/login" replace />;

  const handleSubmit = async (property) => {
    setError('');
    try {
      // Backend sets user_id from JWT; just send the schema-shaped payload.
      await propertiesAPI.create(property);
      setSubmitted(true);
    } catch (e) {
      const msg = e?.message || 'Failed to submit property';
      if (String(msg).toLowerCase().includes('unauthorized')) {
        navigate('/login');
        return;
      }
      setError(msg);
    }
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <div className="pp-success-page">
          <motion.div
            className="pp-success-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="pp-success-icon">🎉</div>
            <h1 className="pp-success-title">Property Listed Successfully!</h1>
            <p className="pp-success-desc">Your property has been submitted and is now visible on the platform.</p>
            <div className="pp-success-actions">
              <button className="btn-primary" onClick={() => navigate('/properties')}>View Properties</button>
              <button className="btn-outline-small" onClick={() => { setSubmitted(false); }}>Post Another</button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="pp-page">
        <div className="pp-header">
          <motion.div
            className="pp-header-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-tag" style={{ color: 'var(--gold-light)' }}>LIST YOUR PROPERTY</span>
            <h1 className="page-title">Post Property</h1>
            <p className="page-subtitle">Reach thousands of potential buyers and tenants across India</p>
          </motion.div>
        </div>
        <div className="pp-form-wrapper">
          {error && (
            <div style={{ marginBottom: 14, padding: '10px 14px', background: 'rgba(231,76,60,.08)', border: '1px solid rgba(231,76,60,.3)', borderRadius: 10, color: '#c0392b', fontSize: 13 }}>
              {error}
            </div>
          )}
          <MultiStepForm onSubmit={handleSubmit} />
        </div>
      </div>
      <Footer />
    </>
  );
}
