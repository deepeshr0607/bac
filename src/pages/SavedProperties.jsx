import { useState, useMemo } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

/* Same property data used across app — keeps cards consistent */
const ALL_PROPERTIES = [
  { id:1, purpose:'buy', type:'Residential', price:'₹45.00 Lakh', title:'Modern 3BHK Apartment', location:'Andheri West, Mumbai', features:['3 BHK','1,200 sqft','2 Bath','Parking'], image:'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600', badge:'New', status:'For Sale' },
  { id:2, purpose:'buy', type:'Villa', price:'₹1.20 Cr', title:'Luxury Villa with Pool', location:'Whitefield, Bangalore', features:['4 BHK','3,500 sqft','4 Bath','Garden'], image:'https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600', badge:'Premium', status:'For Sale' },
  { id:3, purpose:'buy', type:'Residential', price:'₹35.00 Lakh', title:'2BHK Smart Home', location:'Hinjewadi, Pune', features:['2 BHK','900 sqft','2 Bath','Gym'], image:'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600', badge:'New', status:'Under Construction' },
  { id:4, purpose:'buy', type:'Commercial', price:'₹85.00 Lakh', title:'Commercial Office Space', location:'Cyber City, Gurugram', features:['Open Plan','2,800 sqft','Conference','Parking'], image:'https://images.pexels.com/photos/1170686/pexels-photo-1170686.jpeg?auto=compress&cs=tinysrgb&w=600', status:'For Sale' },
  { id:5, purpose:'buy', type:'Residential', price:'₹55.00 Lakh', title:'Premium Penthouse', location:'Bandra, Mumbai', features:['3 BHK','1,600 sqft','3 Bath','Terrace'], image:'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600', status:'Ready to Move' },
  { id:6, purpose:'buy', type:'Plot', price:'₹22.00 Lakh', title:'Residential Plot', location:'Electronic City, Bangalore', features:['2,400 sqft','Corner Plot','East Facing','Approved'], image:'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=600', status:'For Sale' },
  { id:7, purpose:'rent', type:'Residential', price:'₹25,000/mo', title:'Furnished 2BHK for Rent', location:'Koramangala, Bangalore', features:['2 BHK','1,000 sqft','Furnished','WiFi'], image:'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600', status:'Available' },
  { id:8, purpose:'rent', type:'Commercial', price:'₹1,20,000/mo', title:'Co-Working Office Space', location:'Connaught Place, Delhi', features:['Open Plan','1,500 sqft','AC','24/7 Access'], image:'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600', status:'Available' },
  { id:9, purpose:'rent', type:'Residential', price:'₹35,000/mo', title:'3BHK Family Apartment', location:'Jubilee Hills, Hyderabad', features:['3 BHK','1,400 sqft','Semi-Furnished','Club'], image:'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=600', status:'Available' },
  { id:10, purpose:'pg', type:'PG', price:'₹12,000/mo', title:'Premium PG for Professionals', location:'HSR Layout, Bangalore', features:['Single','Meals','WiFi','AC'], image:'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600', status:'Available' },
  { id:11, purpose:'pg', type:'PG', price:'₹8,500/mo', title:'Student PG Near Campus', location:'Powai, Mumbai', features:['Shared','Meals','Laundry','Study Room'], image:'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600', status:'Available' },
  { id:12, purpose:'commercial', type:'Commercial', price:'₹1.50 Cr', title:'Retail Shop Prime Location', location:'MG Road, Bangalore', features:['Ground Floor','800 sqft','High Footfall','Parking'], image:'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=600', status:'For Sale' },
];

export default function SavedProperties() {
  const { user } = useAuth();
  const { savedIds, toggleSave, clearAll, savedCount } = useWishlist();
  const [showConfirm, setShowConfirm] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  const savedProperties = useMemo(() =>
    ALL_PROPERTIES.filter(p => savedIds.has(p.id)),
  [savedIds]);

  const handleClearAll = () => {
    clearAll();
    setShowConfirm(false);
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <Sidebar />
        <main className="dashboard-main">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="dashboard-header">
              <div>
                <h1>❤️ Saved Properties</h1>
                <p>{savedCount} {savedCount === 1 ? 'property' : 'properties'} saved to your wishlist</p>
              </div>
              {savedCount > 0 && (
                <button className="btn-outline-danger" onClick={() => setShowConfirm(true)}>
                  🗑️ Clear All
                </button>
              )}
            </div>

            {/* Clear confirmation dialog */}
            <AnimatePresence>
              {showConfirm && (
                <motion.div className="wishlist-confirm-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="wishlist-confirm-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
                    <div className="wishlist-confirm-icon">⚠️</div>
                    <h3>Clear Wishlist?</h3>
                    <p>This will remove all {savedCount} saved properties from your wishlist. This action cannot be undone.</p>
                    <div className="wishlist-confirm-actions">
                      <button className="btn-outline-small" onClick={() => setShowConfirm(false)}>Cancel</button>
                      <button className="btn-danger" onClick={handleClearAll}>Clear All</button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {savedProperties.length === 0 ? (
              <motion.div className="dashboard-empty-state" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <div className="empty-icon">💔</div>
                <h3>No saved properties yet</h3>
                <p>Browse properties and click the ❤️ heart icon to save them here for later.</p>
                <Link to="/properties" className="btn-primary-small">Browse Properties</Link>
              </motion.div>
            ) : (
              <div className="saved-properties-grid">
                {savedProperties.map((property, i) => (
                  <motion.div
                    key={property.id}
                    className="saved-property-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    layout
                  >
                    <div className="saved-prop-image">
                      <img src={property.image} alt={property.title} />
                      {property.badge && <span className="property-badge">{property.badge}</span>}
                      {property.status && <span className="property-status">{property.status}</span>}
                      <button
                        className="wishlist-btn saved"
                        onClick={() => toggleSave(property.id)}
                        title="Remove from Wishlist"
                      >
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="#e74c3c" stroke="#e74c3c" strokeWidth="2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </button>
                    </div>
                    <div className="saved-prop-info">
                      <span className="saved-prop-price">{property.price}</span>
                      <h3 className="saved-prop-title">{property.title}</h3>
                      <p className="saved-prop-location">📍 {property.location}</p>
                      <div className="saved-prop-features">
                        {property.features?.slice(0, 3).map((f, idx) => (
                          <span key={idx} className="saved-prop-tag">{f}</span>
                        ))}
                      </div>
                      <div className="saved-prop-actions">
                        <Link to={`/property/${property.id}`} className="btn-view">View Details</Link>
                        <button className="btn-remove-wishlist" onClick={() => toggleSave(property.id)}>Remove</button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </>
  );
}
