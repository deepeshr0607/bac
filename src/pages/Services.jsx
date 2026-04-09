import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EMICalculator from '../components/EMICalculator';
import BlogCard from '../components/BlogCard';

function formatNum(n) { return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

export default function Services() {
  const [area, setArea] = useState(2500);
  const [floors, setFloors] = useState(2);
  const [quality, setQuality] = useState('Standard');
  const [calculated, setCalculated] = useState(false);

  const costPerSqFt = quality === 'Luxury' ? 2000 : quality === 'Premium' ? 1700 : 1400;
  const safeFloors = Math.max(1, Number.isFinite(Number(floors)) ? Number(floors) : 1);
  const builtUpArea = (Number.isFinite(Number(area)) ? Number(area) : 0) * safeFloors;
  const total = builtUpArea * costPerSqFt;
  const materials = total * 0.45;
  const labor = total * 0.35;
  const equipment = total * 0.12;
  const permits = total * 0.08;

  const handleCalculate = () => { setCalculated(true); setTimeout(() => setCalculated(false), 2000); };

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        {/* Header */}
        <section className="page-header">
          <motion.div className="page-header-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="section-tag">TOOLS & RESOURCES</span>
            <h1 className="page-title">Real Estate Services</h1>
            <p className="page-subtitle">Smart calculators, expert services, and the latest property insights</p>
          </motion.div>
        </section>

        {/* Project Value Calculator */}
        <section className="cost-estimator">
          <div className="estimator-header">
            <span className="section-tag">CALCULATOR</span>
            <h2>Project Value Calculator</h2>
            <p>Get an instant estimate for your construction project</p>
          </div>
          <div className="estimator-container">
            <div className="estimator-form">
              <div className="form-section">
                <h3>Project Details</h3>
                <div className="form-group">
                  <label>Area per Floor (sq. ft.)</label>
                  <input className="form-input" type="number" value={area} onChange={e => setArea(parseFloat(e.target.value) || 0)} />
                </div>
                <div className="form-group">
                  <label>Number of Floors</label>
                  <input className="form-input" type="number" min="1" value={floors} onChange={e => setFloors(parseInt(e.target.value) || 1)} />
                </div>
                <div className="form-group">
                  <label>Construction Quality</label>
                  <select className="form-input" value={quality} onChange={e => setQuality(e.target.value)}>
                    <option>Standard</option>
                    <option>Premium</option>
                    <option>Luxury</option>
                  </select>
                </div>
              </div>
              <button className="btn-calculate" onClick={handleCalculate} style={calculated ? { background: '#28a745' } : {}}>
                {calculated ? '✓ Calculated' : 'Calculate Estimate'}
              </button>
            </div>
            <div className="results-card">
              <h3>Estimated Cost</h3>
              <div className="total-cost">
                <p className="cost-label">Total Estimated Cost</p>
                <p className="cost-value">₹{formatNum(total)}</p>
                <p className="cost-range" style={{ marginTop: 6, opacity: 0.9 }}>Built-up Area: {formatNum(builtUpArea)} sq. ft.</p>
                <p className="cost-range">Range: ₹{formatNum(total * 0.9)} – ₹{formatNum(total * 1.1)}</p>
              </div>
              <div className="cost-breakdown">
                {[
                  { label: 'Materials', value: materials, pct: 45 },
                  { label: 'Labor', value: labor, pct: 35 },
                  { label: 'Equipment', value: equipment, pct: 12 },
                  { label: 'Permits', value: permits, pct: 8 },
                ].map((b, i) => (
                  <div key={i} className="breakdown-item">
                    <span className="breakdown-label">{b.label}</span>
                    <div className="breakdown-bar"><div className="bar-fill" style={{ width: `${b.pct}%` }} /></div>
                    <span className="breakdown-value">₹{formatNum(b.value)}</span>
                  </div>
                ))}
              </div>
              <div className="cost-notes"><p>* Estimates are indicative. Actual costs may vary based on location and market conditions.</p></div>
            </div>
          </div>
        </section>

        {/* EMI Calculator */}
        <section className="emi-section">
          <div className="estimator-header">
            <span className="section-tag">FINANCE</span>
            <h2>EMI Calculator</h2>
            <p>Plan your home loan with our interactive EMI calculator</p>
          </div>
          <EMICalculator />
        </section>

        {/* Additional Services */}
        <section className="additional-services">
          <div className="estimator-header">
            <span className="section-tag">SERVICES</span>
            <h2>Additional Services</h2>
            <p>End-to-end support for your real estate journey</p>
          </div>
          <div className="services-grid">
            {[
              { icon: '🏛️', title: 'Legal Services', desc: 'Property verification, documentation, and legal compliance' },
              { icon: '💳', title: 'Loan Assistance', desc: 'Help with home loan applications and approvals' },
              { icon: '🛡️', title: 'Insurance', desc: 'Property and construction insurance solutions' },
              { icon: '🔑', title: 'Property Management', desc: 'End-to-end property management for landlords' },
              { icon: '📊', title: 'Market Analysis', desc: 'Data-driven insights on property market trends' },
            ].map((s, i) => (
              <motion.div key={i} className="service-item" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,.08)' }}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Blog Section */}
        <section className="blog-section">
          <div className="estimator-header">
            <span className="section-tag">INSIGHTS</span>
            <h2>Latest Property News</h2>
            <p>Stay informed with the latest trends and tips in real estate</p>
          </div>
          <div className="blog-grid">
            {BlogCard.BLOGS.map((b, i) => (
              <BlogCard key={i} blog={b} index={i} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <motion.div className="cta-content" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2>Need Expert Assistance?</h2>
            <p>Our team of professionals is ready to help you with your real estate needs.</p>
            <div className="cta-buttons">
              <Link to="/professionals" className="btn-hero">Find Professionals →</Link>
              <Link to="/post-property" className="btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.5)' }}>Post Property</Link>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
