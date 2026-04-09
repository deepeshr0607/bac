import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';

export default function RecommendedProperties() {
  const location = useLocation();
  const state = location.state || {};
  const results = Array.isArray(state.results) ? state.results : [];
  const criteria = state.criteria || null;

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <section className="page-header">
          <motion.div className="page-header-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">RECOMMENDATIONS</span>
            <h1 className="page-title">Recommended Properties</h1>
            <p className="page-subtitle">Curated matches based on your preferences</p>
          </motion.div>
        </section>

        <section style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--sp-12) var(--sp-16)' }}>
          {!criteria ? (
            <div className="pp-success-page" style={{ paddingTop: 0 }}>
              <div className="pp-success-card">
                <div className="pp-success-icon">🧠</div>
                <h2 className="pp-success-title">Take the quiz first</h2>
                <p className="pp-success-desc">We’ll recommend properties after you answer a few quick questions.</p>
                <Link to="/property-quiz" className="btn-primary">Start Quiz</Link>
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--sp-8) var(--sp-10)',
                  marginBottom: 'var(--sp-10)',
                  boxShadow: 'var(--shadow-lg)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: 'var(--fs-2xl)', fontWeight: 900 }}>Your Matches ({results.length})</h2>
                  <Link to="/property-quiz" className="btn-outline-small">Retake Quiz</Link>
                </div>
                <div style={{ marginTop: 12, color: 'var(--text-muted)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <span><strong>Budget:</strong> {criteria.budget}</span>
                  <span><strong>City:</strong> {criteria.city}</span>
                  <span><strong>Type:</strong> {criteria.propertyType}</span>
                  <span><strong>BHK:</strong> {criteria.bhk}</span>
                </div>
              </div>

              {results.length === 0 ? (
                <p className="dashboard-empty">
                  No strong matches found. Try widening your budget or changing property type/BHK.
                </p>
              ) : (
                <div className="properties-grid">
                  {results.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

