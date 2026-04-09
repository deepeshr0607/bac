import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function UnderConstruction() {
  return (
    <div className="construction-page">
      <motion.div
        className="construction-container"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="construction-icon">🏗️</div>
        <h1 className="construction-text">Under Construction</h1>
        <p className="construction-sub">This page is being built. Check back soon!</p>
        <Link to="/home" className="btn-hero">← Back to Home</Link>
      </motion.div>
    </div>
  );
}
