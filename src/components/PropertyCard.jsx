import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';

export default function PropertyCard({ property }) {
  const { id, title, price, location, features, image, badge, status } = property;
  const { toggleSave, isSaved } = useWishlist();
  const saved = isSaved(id);

  return (
    <motion.div
      className="property-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="property-image">
        <img src={image} alt={title} />
        {badge && <div className="property-badge">{badge}</div>}
        {status && <div className="property-status">{status}</div>}
        <button
          className={`wishlist-btn${saved ? ' saved' : ''}`}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleSave(id); }}
          title={saved ? 'Remove from Wishlist' : 'Save to Wishlist'}
          aria-label={saved ? 'Remove from Wishlist' : 'Save to Wishlist'}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill={saved ? '#e74c3c' : 'none'} stroke={saved ? '#e74c3c' : '#fff'} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div className="property-info">
        <div className="property-price">{price}</div>
        <h3 className="property-title">{title}</h3>
        <p className="property-location">📍 {location}</p>
        {features && (
          <div className="property-features">
            {features.map((f, i) => <span key={i}>{f}</span>)}
          </div>
        )}
        <div className="property-actions">
          <Link to={id ? `/property/${id}` : '#'} className="btn-view">View Details</Link>
        </div>
      </div>
    </motion.div>
  );
}
