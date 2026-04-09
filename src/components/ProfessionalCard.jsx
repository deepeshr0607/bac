import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function ProfessionalCard({ professional }) {
  const navigate = useNavigate();
  const { name, role, location, tags, experience, projects, rating, reviews, image, featured } = professional;
  return (
    <motion.div
      className={`professional-card${featured ? ' featured' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {featured && <div className="featured-label">Top Rated</div>}
      <div className="professional-header">
        <div className="professional-avatar">
          <img src={image} alt={name} />
          <div className="verified-badge">✓</div>
        </div>
        <div className="professional-rating">
          <span className="stars">★★★★★</span>
          <span className="rating-text">{rating || '5.0'} ({reviews || 0})</span>
        </div>
      </div>
      <div className="professional-info">
        <h3>{name}</h3>
        <p className="professional-role">{role}</p>
        <p className="professional-location">📍 {location}</p>
        {tags && (
          <div className="professional-tags">
            {tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
          </div>
        )}
        <div className="professional-stats">
          <div className="stat-item">
            <div className="stat-value">{experience || '10'}+</div>
            <div className="stat-label">Years Exp.</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{projects || 50}</div>
            <div className="stat-label">Projects</div>
          </div>
        </div>
        <button className="btn-contact" onClick={() => navigate(`/professional/${professional.id}`)}>
          View Details
        </button>
      </div>
    </motion.div>
  );
}
