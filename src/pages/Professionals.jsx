import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProfessionalCard from '../components/ProfessionalCard';
import { professionalsAPI } from '../services/api';

const CATEGORIES = ['All Professionals', 'Architects', 'Builders', 'Interior Designers', 'Contractors', 'Legal Advisors', 'Consultants'];

function getCategoryFromRole(role) {
  const r = (role || '').toLowerCase();
  if (r.includes('architect')) return 'Architects';
  if (r.includes('builder')) return 'Builders';
  if (r.includes('interior')) return 'Interior Designers';
  if (r.includes('contractor')) return 'Contractors';
  if (r.includes('legal') || r.includes('advisor')) return 'Legal Advisors';
  if (r.includes('consultant') || r.includes('agent') || r.includes('manager') || r.includes('engineer')) return 'Consultants';
  return 'All Professionals';
}

export default function Professionals() {
  const [activeCategory, setActiveCategory] = useState('All Professionals');
  const [allProfessionals, setAllProfessionals] = useState([]);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    setLoadError(null);
    professionalsAPI.getAll().then(({ data, error }) => {
      setAllProfessionals(data);
      setLoadError(error);
    });
  }, []);

  const filtered = activeCategory === 'All Professionals'
    ? allProfessionals
    : allProfessionals.filter(p => getCategoryFromRole(p.role || p.category) === activeCategory);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <section className="page-header">
          <motion.div className="page-header-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">EXPERT NETWORK</span>
            <h1 className="page-title">Find Trusted Professionals</h1>
            <p className="page-subtitle">Connect with verified architects, engineers, and contractors across India</p>
          </motion.div>
        </section>

        <section className="categories-section">
          <div className="categories-scroll">
            {CATEGORIES.map(c => (
              <button key={c} className={`category-tag${activeCategory === c ? ' active' : ''}`} onClick={() => setActiveCategory(c)}>{c}</button>
            ))}
          </div>
        </section>

        <section className="professionals-section">
          {loadError && (
            <div
              className="auth-error"
              role="alert"
              style={{
                marginBottom: 'var(--sp-6)',
                padding: 'var(--sp-4) var(--sp-6)',
                background: 'rgba(220, 53, 69, .08)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(220, 53, 69, .25)',
                maxWidth: 'var(--max-width)',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              <strong>Could not load professionals.</strong> {loadError}
            </div>
          )}
          <div className="professionals-header">
            <h2>Available Professionals ({filtered.length})</h2>
          </div>
          <div className="professionals-grid">
            {filtered.map((p, i) => (
              <ProfessionalCard key={i} professional={p} />
            ))}
          </div>
        </section>

        <section className="trust-section">
          <h2>Why Choose BrickBase Professionals?</h2>
          <div className="trust-grid">
            {[
              { icon: '✓', title: 'Verified Experts', desc: 'All professionals are vetted and background-checked' },
              { icon: '⭐', title: 'Rated & Reviewed', desc: 'Transparent ratings from real clients' },
              { icon: '🔒', title: 'Secure Payments', desc: 'Protected transactions with milestone-based payments' },
              { icon: '💬', title: 'Direct Communication', desc: 'Chat directly with professionals before hiring' },
            ].map((t, i) => (
              <motion.div key={i} className="trust-item" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="trust-icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
