import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Start() {
  const { user } = useAuth();

  return (
    <div className="start-page">
      <div className="start-bg">
        <div className="start-bg-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
      </div>

      <header className="start-header">
        <Link to="/" className="start-logo">
          <span className="logo-icon">◆</span> BrickBase
        </Link>
      </header>

      <section className="start-hero">
        <motion.div
          className="hero-inner"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="hero-tag">INDIA'S PREMIUM REAL ESTATE PLATFORM</p>
          <h1 className="hero-title">
            <span className="title-line">Build Your Dream.</span>
            <span className="title-line">
              Brick by <span className="highlight">Brick.</span>
            </span>
          </h1>
          <p className="hero-desc">
            From finding premium properties to managing full construction projects —
            BrickBase brings India's real estate and construction ecosystem together,
            beautifully.
          </p>
          <Link to={user ? '/home' : '/signup'} className="btn-get-started">
            Get Started →
          </Link>
        </motion.div>
      </section>

      <motion.section
        className="start-quote"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="quote-text">
          "The strength of a building lies in its foundation —<br />
          the strength of a dream lies in its builder."
        </p>
      </motion.section>

      <section className="start-features">
        <h2 className="features-title">What makes BrickBase different?</h2>
        <div className="features-grid">
          {[
            { icon: '🏠', title: 'Premium Properties', desc: 'Curated collection of verified residential and commercial listings across India.' },
            { icon: '👷', title: 'Expert Network', desc: 'Connect with verified architects, engineers, and contractors for your projects.' },
            { icon: '📊', title: 'Project Dashboard', desc: 'Real-time tracking of timelines, budgets, team members, and milestones.' },
            { icon: '💡', title: 'Cost Estimator', desc: 'AI-powered construction cost estimation with detailed breakdowns.' },
          ].map((f, i) => (
            <motion.div
              key={i}
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="features-cta">
          <Link to={user ? '/home' : '/signup'} className="btn-hero">Explore Platform →</Link>
        </div>
      </section>

      <footer className="start-footer">
        <p>&copy; 2026 BrickBase. All rights reserved.</p>
      </footer>
    </div>
  );
}
