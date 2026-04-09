import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { professionalsAPI, professionalLeadsAPI } from '../services/api';

const fallbackAvatar = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'Professional')}&background=c4a574&color=fff&size=240`;

export default function ProfessionalDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Gallery/lightbox
  const [activeImg, setActiveImg] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Enquiry
  const [enquiry, setEnquiry] = useState({ name: user?.name || '', phone: '', message: 'Hi, I would like to know more about your services.' });
  const [sent, setSent] = useState(false);

  const portfolio = useMemo(() => {
    const p = professional?.portfolio_images || professional?.portfolioImages || [];
    if (Array.isArray(p)) return p.filter(Boolean);
    return [];
  }, [professional]);

  const images = useMemo(() => {
    if (portfolio.length > 0) return portfolio;
    const profile = professional?.profile_photo || professional?.image;
    return profile ? [profile] : [];
  }, [portfolio, professional]);

  const goPrev = useCallback(() => setActiveImg((prev) => (prev - 1 + images.length) % images.length), [images.length]);
  const goNext = useCallback(() => setActiveImg((prev) => (prev + 1) % images.length), [images.length]);

  const handleKeyDown = useCallback(
    (e) => {
      if (!isLightboxOpen) return;
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') setIsLightboxOpen(false);
    },
    [goNext, goPrev, isLightboxOpen]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isLightboxOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const p = await professionalsAPI.getById(id);
        if (!cancelled) setProfessional(p);
      } catch (e) {
        if (!cancelled) setErrorMsg(e?.message || 'Failed to load professional');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const displayName = professional?.name || 'Professional';
  const profilePhoto = professional?.profile_photo || professional?.image || fallbackAvatar(displayName);
  const companyLogo = professional?.company_logo || professional?.companyLogo || '';

  const specialization = professional?.specialization || '';
  const services = professional?.services || '';
  const workingAreas = professional?.working_areas || professional?.workingAreas || '';
  const description =
    professional?.description ||
    `${professional?.category || 'Professional'} with ${professional?.experience || '0'} years of experience.`;

  const handleSubmitEnquiry = async (e) => {
    e.preventDefault();
    if (!enquiry.name || !enquiry.phone) return;
    try {
      await professionalLeadsAPI.create({
        professional_id: Number(id),
        name: enquiry.name,
        phone: enquiry.phone,
        message: enquiry.message,
      });
      setSent(true);
    } catch (err) {
      console.error('Professional enquiry error:', err);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pp-success-page">
          <div className="pp-success-card">
            <div className="pp-success-icon">⏳</div>
            <h1 className="pp-success-title">Loading professional…</h1>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!professional || errorMsg) {
    return (
      <>
        <Navbar />
        <div className="pp-success-page">
          <div className="pp-success-card">
            <div className="pp-success-icon">🔎</div>
            <h1 className="pp-success-title">Professional Not Found</h1>
            <p className="pp-success-desc">{errorMsg || 'The professional you are looking for does not exist.'}</p>
            <Link to="/professionals" className="btn-primary">
              Browse Professionals
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="prodet-page">
        <div className="pd-breadcrumb">
          <Link to="/home">Home</Link> <span>/</span>
          <Link to="/professionals">Professionals</Link> <span>/</span>
          <span>{displayName}</span>
        </div>

        <div className="prodet-layout">
          {/* LEFT */}
          <div className="prodet-main">
            <motion.div className="prodet-hero" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <div className="prodet-photo">
                <img src={profilePhoto} alt={displayName} />
              </div>
              <div className="prodet-hero-info">
                <div className="prodet-top">
                  <div>
                    <h1 className="prodet-name">{displayName}</h1>
                    <div className="prodet-meta">
                      <span className="prodet-badge">{professional.category || professional.role || 'Professional'}</span>
                      <span className="prodet-dot">•</span>
                      <span>{professional.experience ? `${professional.experience} yrs exp.` : 'Experience —'}</span>
                    </div>
                  </div>
                  {companyLogo && (
                    <div className="prodet-logo" title="Company Logo">
                      <img src={companyLogo} alt="Company logo" />
                    </div>
                  )}
                </div>

                <div className="prodet-loc">
                  📍 {professional.locality || '—'}
                  {professional.city ? `, ${professional.city}` : ''}
                </div>

                <div className="prodet-actions">
                  <button
                    className="btn-primary-small"
                    onClick={() => professional.user_id && navigate(`/messages?user=${professional.user_id}`)}
                    disabled={!professional.user_id}
                    title={!professional.user_id ? 'Chat unavailable' : 'Chat'}
                  >
                    💬 Chat with Professional
                  </button>
                  <button className="btn-outline-small" onClick={() => document.getElementById('prodet-enquiry')?.scrollIntoView({ behavior: 'smooth' })}>
                    ✉️ Send Enquiry
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div className="pd-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <h2 className="pd-card-title">About Professional</h2>
              <div className="prodet-about-grid">
                <div className="prodet-about-item">
                  <span className="prodet-label">Specialization</span>
                  <span className="prodet-value">{specialization || '—'}</span>
                </div>
                <div className="prodet-about-item">
                  <span className="prodet-label">Services Offered</span>
                  <span className="prodet-value">{services || '—'}</span>
                </div>
                <div className="prodet-about-item">
                  <span className="prodet-label">Working Areas</span>
                  <span className="prodet-value">{workingAreas || '—'}</span>
                </div>
              </div>
              <div className="prodet-desc">{description}</div>
            </motion.div>

            <motion.div className="pd-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="pd-card-title">Portfolio</h2>
              {images.length === 0 ? (
                <div className="msg-list-empty">No portfolio images yet.</div>
              ) : (
                <>
                  <div className="prodet-gallery-main" onClick={() => setIsLightboxOpen(true)} role="button" tabIndex={0}>
                    <img src={images[activeImg]} alt="Portfolio" />
                    <div className="pd-img-count">📷 {activeImg + 1} / {images.length}</div>
                  </div>
                  {images.length > 1 && (
                    <div className="pd-gallery-thumbs">
                      {images.map((img, i) => (
                        <button key={i} className={`pd-thumb${activeImg === i ? ' active' : ''}`} onClick={() => setActiveImg(i)}>
                          <img src={img} alt={`Portfolio ${i + 1}`} />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </div>

          {/* RIGHT */}
          <aside className="prodet-side" id="prodet-enquiry">
            <div className="pd-contact-card">
              <h3 className="pd-enquiry-title">Send Enquiry</h3>
              {sent ? (
                <div className="pd-enquiry-sent">
                  <div className="pd-enquiry-sent-icon">✅</div>
                  <h3>Enquiry Sent!</h3>
                  <p>The professional will contact you soon.</p>
                </div>
              ) : (
                <form className="pd-enquiry-form" onSubmit={handleSubmitEnquiry}>
                  <input
                    className="pd-form-input"
                    placeholder="Your Name *"
                    value={enquiry.name}
                    onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                    required
                  />
                  <input
                    className="pd-form-input"
                    placeholder="Phone Number *"
                    type="tel"
                    value={enquiry.phone}
                    onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                    required
                  />
                  <textarea
                    className="pd-form-textarea"
                    rows={4}
                    placeholder="Message"
                    value={enquiry.message}
                    onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                  />
                  <button type="submit" className="btn-primary full-width">
                    📩 Submit Enquiry
                  </button>
                </form>
              )}
              <div className="pd-divider" />
              <button
                className="btn-outline-small full-width"
                onClick={() => professional.user_id && navigate(`/messages?user=${professional.user_id}`)}
                disabled={!professional.user_id}
              >
                💬 Chat with Professional
              </button>
            </div>
          </aside>
        </div>
      </main>
      <Footer />

      <AnimatePresence>
        {isLightboxOpen && images.length > 0 && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsLightboxOpen(false);
            }}
          >
            <button className="lightbox-close" onClick={() => setIsLightboxOpen(false)}>
              &times;
            </button>
            <div className="lightbox-counter">
              {activeImg + 1} / {images.length}
            </div>
            {images.length > 1 && (
              <>
                <button className="lightbox-arrow lightbox-arrow-left" onClick={goPrev}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button className="lightbox-arrow lightbox-arrow-right" onClick={goNext}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}
            <motion.img
              key={activeImg}
              className="lightbox-image"
              src={images[activeImg]}
              alt={`Portfolio - ${activeImg + 1}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
            />
            <div className="lightbox-thumbs">
              {images.map((img, i) => (
                <button key={i} className={`lightbox-thumb${activeImg === i ? ' active' : ''}`} onClick={() => setActiveImg(i)}>
                  <img src={img} alt={`Thumb ${i + 1}`} />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

