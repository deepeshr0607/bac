import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';
import { propertiesAPI } from '../services/api';

const PURPOSES = [
  { key: 'buy', label: '🏠 Buy' },
  { key: 'rent', label: '🔑 Rent' },
  { key: 'pg', label: '🏨 PG' },
  { key: 'commercial', label: '🏢 Commercial' },
];

function matchesPriceRange(price, range) {
  switch (range) {
    case 'Under ₹25 Lakh': return price <= 25;
    case '₹25-50 Lakh': return price >= 25 && price <= 50;
    case '₹50 Lakh - 1 Cr': return price >= 50 && price <= 100;
    case 'Above ₹1 Cr': return price > 100;
    default: return true;
  }
}

function rupeesToLakh(rupees) {
  const n = Number(rupees);
  if (!Number.isFinite(n)) return 0;
  return n / 100000;
}

function formatRupees(rupees) {
  const n = Number(rupees);
  if (!Number.isFinite(n)) return '—';
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

export default function Properties() {
  const [purpose, setPurpose] = useState('buy');
  const [filterType, setFilterType] = useState('All Types');
  const [filterStatus, setFilterStatus] = useState('All Status');
  const [filterPrice, setFilterPrice] = useState('Any Price');
  const [locationQuery, setLocationQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [allProperties, setAllProperties] = useState([]);
  const [loadError, setLoadError] = useState(null);
  const PAGE_SIZE = 6;

  useEffect(() => {
    setLoadError(null);
    propertiesAPI.getAll().then(({ data, error }) => {
      setAllProperties(data);
      setLoadError(error);
    });
  }, []);

  const filtered = useMemo(() => {
    return allProperties.filter(p => {
      if (p.purpose !== purpose) return false;
      if (filterType !== 'All Types' && p.type !== filterType) return false;
      if (filterStatus !== 'All Status' && p.status !== filterStatus) return false;
      const priceLakh = rupeesToLakh(p.price);
      if (filterPrice !== 'Any Price' && !matchesPriceRange(priceLakh, filterPrice)) return false;
      if (locationQuery && !p.location.toLowerCase().includes(locationQuery.toLowerCase())) return false;
      return true;
    });
  }, [allProperties, purpose, filterType, filterStatus, filterPrice, locationQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const formatPrice = (rupees, pPurpose) => {
    const n = Number(rupees);
    if (!Number.isFinite(n)) return '—';
    if (pPurpose === 'rent' || pPurpose === 'pg') return `${formatRupees(n)} /mo`;
    const lakh = n / 100000;
    if (lakh >= 100) return `₹${(lakh / 100).toFixed(2)} Cr`;
    return `₹${lakh.toFixed(2)} Lakh`;
  };

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <section className="page-header">
          <motion.div className="page-header-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">BROWSE LISTINGS</span>
            <h1 className="page-title">Discover Properties</h1>
            <p className="page-subtitle">Find your perfect property from our curated collection across India</p>
          </motion.div>
        </section>

        <section className="filters-section">
          <div className="purpose-filter-container">
            <span className="purpose-filter-label">I want to</span>
            <div className="purpose-filter-tabs">
              {PURPOSES.map(p => (
                <button key={p.key} className={`purpose-tab${purpose === p.key ? ' active' : ''}`} onClick={() => { setPurpose(p.key); setPage(1); }}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="filters-container">
            <div className="filter-group">
              <label>Property Type</label>
              <select className="filter-select" value={filterType} onChange={e => { setFilterType(e.target.value); setPage(1); }}>
                <option>All Types</option><option>Residential</option><option>Villa</option><option>Commercial</option><option>Plot</option><option>PG</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Status</label>
              <select className="filter-select" value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}>
                <option>All Status</option><option>For Sale</option><option>Ready to Move</option><option>Under Construction</option><option>Available</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Price Range</label>
              <select className="filter-select" value={filterPrice} onChange={e => { setFilterPrice(e.target.value); setPage(1); }}>
                <option>Any Price</option><option>Under ₹25 Lakh</option><option>₹25-50 Lakh</option><option>₹50 Lakh - 1 Cr</option><option>Above ₹1 Cr</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Location</label>
              <input className="filter-input" placeholder="Search location..." value={locationQuery} onChange={e => { setLocationQuery(e.target.value); setPage(1); }} />
            </div>
          </div>
        </section>

        <section className="properties-section">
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
              <strong>Could not load listings.</strong> {loadError}
            </div>
          )}
          <div className="properties-header">
            <h2>Showing {filtered.length} Properties</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)' }}>
              <Link to="/post-property" className="btn-primary-small" style={{ whiteSpace: 'nowrap' }}>+ Post Property</Link>
              <div className="view-toggle">
                <button className={`view-btn${viewMode === 'grid' ? ' active' : ''}`} onClick={() => setViewMode('grid')}>Grid</button>
                <button className={`view-btn${viewMode === 'list' ? ' active' : ''}`} onClick={() => setViewMode('list')}>List</button>
              </div>
            </div>
          </div>
          <div className="properties-grid" style={viewMode === 'list' ? { gridTemplateColumns: '1fr' } : {}}>
            {visible.map(p => (
              <PropertyCard
                key={p.id}
                property={{ ...p, price: formatPrice(p.price, p.purpose) }}
              />
            ))}
            {!loadError && filtered.length === 0 && (
              <p className="dashboard-empty">
                {allProperties.length === 0
                  ? 'No properties in the catalog yet. Post one or run the server seed script if you use demo data.'
                  : 'No properties match your filters.'}
              </p>
            )}
          </div>
          {totalPages > 1 && (
            <div className="pagination">
              <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))}>← Previous</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} className={`page-num${currentPage === i + 1 ? ' active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}
              <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next →</button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
