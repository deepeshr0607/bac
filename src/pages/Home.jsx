import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import AIAssistantButton from '../components/AIAssistantButton';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        {/* Hero */}
        <section className="hero">
          <motion.div className="hero-content" initial="hidden" animate="visible" variants={stagger}>
            <motion.p className="hero-tag" variants={fadeUp}>TRUSTED BY 10,000+ HOMEOWNERS</motion.p>
            <motion.h1 className="hero-title" variants={fadeUp}>
              India's Most Trusted <span className="highlight">Real Estate</span> & Construction Platform
            </motion.h1>
            <motion.p className="hero-subtitle" variants={fadeUp}>
              Browse premium properties, connect with verified professionals, and manage your construction projects — all in one platform.
            </motion.p>
            <motion.div className="hero-cta" variants={fadeUp}>
              <Link to="/properties" className="btn-hero">Find Properties →</Link>
              <Link to={user ? '/post-property' : '/signup'} className="btn-outline">Post Property</Link>
            </motion.div>
            <motion.div className="hero-stats" variants={fadeUp}>
              {[
                { num: '10,000+', label: 'Properties' },
                { num: '500+', label: 'Professionals' },
                { num: '2,000+', label: 'Projects' },
                { num: '₹500Cr+', label: 'Transactions' },
              ].map((s, i) => (
                <div className="stat" key={i}>
                  <div className="stat-number">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Features */}
        <section className="features">
          <div className="section-header">
            <span className="section-tag">COMPREHENSIVE PLATFORM</span>
            <h2 className="section-title">Everything You Need, One Platform</h2>
          </div>
          <motion.div className="features-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {[
              { icon: '🏠', title: 'Property Discovery', desc: 'Browse thousands of verified properties with advanced filters, virtual tours, and detailed analytics.', link: '/properties', linkText: 'Browse Properties →' },
              { icon: '👷', title: 'Expert Network', desc: 'Connect with verified architects, engineers, interior designers, and contractors across India.', link: '/professionals', linkText: 'Find Experts →' },
              { icon: '📝', title: 'Post Property', desc: 'List your property in minutes with our smart multi-step form and reach thousands of buyers.', link: '/post-property', linkText: 'Post Now →' },
              { icon: '💰', title: 'Cost Estimation', desc: 'Get accurate construction cost estimates with detailed breakdowns for materials, labor, and more.', link: '/services', linkText: 'Estimate Costs →' },
              { icon: '📊', title: 'Manage Listings', desc: 'Track your property listings, monitor views, and manage inquiries from your personal dashboard.', link: '/dashboard', linkText: 'My Dashboard →' },
              { icon: '📈', title: 'Property Leads', desc: 'Get real-time notifications when buyers show interest in your properties.', link: '/property-leads', linkText: 'View Leads →' },
            ].map((f, i) => (
              <motion.div key={i} className="feature-card" variants={fadeUp}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <Link to={f.link} className="feature-link">{f.linkText}</Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Process */}
        <section className="process">
          <div className="section-header">
            <span className="section-tag">HOW IT WORKS</span>
            <h2 className="section-title">Simple Steps to Your Dream Home</h2>
          </div>
          <div className="process-steps">
            {[
              { num: '01', title: 'Discover', desc: 'Browse properties and professionals that match your vision' },
              { num: '02', title: 'Connect', desc: 'Get in touch with verified experts and schedule consultations' },
              { num: '03', title: 'Plan', desc: 'Use our tools to estimate costs and create project timelines' },
              { num: '04', title: 'Build', desc: 'Manage your project with our real-time tracking dashboard' },
            ].map((step, i, arr) => (
              <span key={i} style={{ display: 'contents' }}>
                <motion.div
                  className="process-step"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                >
                  <div className="step-number">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.div>
                {i < arr.length - 1 && <div className="process-connector" />}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <motion.div className="cta-content" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2>Ready to Build Your Dream?</h2>
            <p>Join thousands of homeowners and professionals who trust BrickBase for their real estate and construction needs.</p>
            <div className="cta-buttons">
              <Link to={user ? '/post-property' : '/signup'} className="btn-hero">Get Started Free →</Link>
              <Link to="/properties" className="btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.5)' }}>
                Browse Properties
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
      <AIAssistantButton />
      <Footer />
    </>
  );
}
