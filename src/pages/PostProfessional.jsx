import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { professionalsAPI } from '../services/api';

const CATEGORIES = ['Builder', 'Architect', 'Interior Designer', 'Contractor', 'Legal Advisor', 'Property Consultant', 'Loan Agent'];

const STEPS = [
  { id: 1, label: 'Basic Info', icon: '👤' },
  { id: 2, label: 'Contact', icon: '📞' },
  { id: 3, label: 'Profile', icon: '📋' },
  { id: 4, label: 'Uploads', icon: '📷' },
  { id: 5, label: 'Review', icon: '✅' },
];

const initialData = {
  name: '', category: '', experience: '', company: '',
  phone: '', email: '', address: '', city: '', locality: '',
  specialization: '', services: '', workingAreas: '', description: '',
  profilePhoto: null, companyLogo: null, portfolioImages: [],
};

function calcScore(d) {
  const fields = [d.name, d.category, d.experience, d.company, d.phone, d.email, d.city, d.locality, d.specialization, d.services, d.workingAreas, d.description, d.address];
  const filled = fields.filter(f => f && String(f).trim() !== '').length;
  const hasPhoto = d.profilePhoto ? 1 : 0;
  const hasPortfolio = d.portfolioImages.length > 0 ? 1 : 0;
  return Math.min(100, Math.round(((filled + hasPhoto + hasPortfolio) / (fields.length + 2)) * 100));
}

function ReviewRow({ label, value }) {
  if (!value) return null;
  return <div className="msf-review-row"><span className="msf-review-label">{label}</span><span className="msf-review-value">{value}</span></div>;
}

export default function PostProfessional() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initialData);
  const [dir, setDir] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  const update = (fields) => setData(prev => ({ ...prev, ...fields }));
  const score = calcScore(data);
  const next = () => { if (step < 5) { setDir(1); setStep(s => s + 1); } };
  const prev = () => { if (step > 1) { setDir(-1); setStep(s => s - 1); } };
  const goTo = (s) => { setDir(s > step ? 1 : -1); setStep(s); };

  const handleFileUpload = (key, e, multiple = false) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (multiple) {
      const previews = files.map(f => ({ name: f.name, url: URL.createObjectURL(f) }));
      update({ [key]: [...(data[key] || []), ...previews] });
    } else {
      update({ [key]: { name: files[0].name, url: URL.createObjectURL(files[0]) } });
    }
    e.target.value = '';
  };

  const removePortfolio = (idx) => update({ portfolioImages: data.portfolioImages.filter((_, i) => i !== idx) });

  const handleSubmit = async () => {
    const prof = {
      name: data.name,
      role: data.category,
      location: `${data.locality}${data.locality && data.city ? ', ' : ''}${data.city}`,
      tags: [data.specialization, ...(data.services ? data.services.split(',').map(s => s.trim()) : [])].filter(Boolean).slice(0, 3),
      experience: data.experience,
      projects: 0,
      rating: '—',
      reviews: 0,
      image: data.profilePhoto?.url || `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=c4a574&color=fff&size=200`,
      company: data.company,
      phone: data.phone,
      email: data.email,
      address: data.address,
      workingAreas: data.workingAreas,
      description: data.description,
      companyLogo: data.companyLogo?.url || '',
      portfolioImages: data.portfolioImages.map(p => p.url),
      addedBy: user.email,
      created_at: new Date().toISOString(),
    };
    await professionalsAPI.create(prof);
    setSubmitted(true);
  };

  const stepVariants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  const field = (label, key, placeholder, type = 'text') => (
    <div className="msf-field">
      <label className="msf-label">{label}</label>
      <input className="msf-input" type={type} placeholder={placeholder} value={data[key]} onChange={e => update({ [key]: e.target.value })} />
    </div>
  );

  if (submitted) {
    return (
      <>
        <Navbar />
        <div className="pp-success-page">
          <motion.div className="pp-success-card" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <div className="pp-success-icon">🎉</div>
            <h1 className="pp-success-title">Professional Added Successfully!</h1>
            <p className="pp-success-desc">The professional profile is now visible on the Professionals page.</p>
            <div className="pp-success-actions">
              <button className="btn-primary" onClick={() => navigate('/professionals')}>View Professionals</button>
              <button className="btn-outline-small" onClick={() => { setSubmitted(false); setData(initialData); setStep(1); }}>Add Another</button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </>
    );
  }

  const renderStep = () => {
    switch (step) {
      case 1: return (
        <div className="msf-step">
          <h2 className="msf-step-title">Basic Information</h2>
          <p className="msf-step-desc">Tell us about the professional</p>
          {field('Professional Name', 'name', 'e.g. Arjun Mehta')}
          <div className="msf-field">
            <label className="msf-label">Category</label>
            <div className="msf-chip-group">
              {CATEGORIES.map(c => (
                <button key={c} type="button" className={`msf-chip${data.category === c ? ' active' : ''}`} onClick={() => update({ category: c })}>{c}</button>
              ))}
            </div>
          </div>
          <div className="msf-grid-2">
            {field('Experience (years)', 'experience', 'e.g. 10', 'number')}
            {field('Company Name', 'company', 'e.g. Mehta Associates')}
          </div>
          {data.name && data.category && <div className="msf-selection-summary">✓ {data.name} — {data.category}{data.experience ? `, ${data.experience} years exp.` : ''}</div>}
        </div>
      );
      case 2: return (
        <div className="msf-step">
          <h2 className="msf-step-title">Contact Details</h2>
          <p className="msf-step-desc">How can clients reach this professional?</p>
          <div className="msf-grid-2">
            {field('Phone Number', 'phone', '+91 98765 43210', 'tel')}
            {field('Email', 'email', 'name@company.com', 'email')}
          </div>
          {field('Office Address', 'address', 'e.g. 12, MG Road, Suite 5')}
          <div className="msf-grid-2">
            {field('City', 'city', 'e.g. Mumbai')}
            {field('Locality', 'locality', 'e.g. Andheri West')}
          </div>
        </div>
      );
      case 3: return (
        <div className="msf-step">
          <h2 className="msf-step-title">Professional Profile</h2>
          <p className="msf-step-desc">Highlight expertise and services</p>
          {field('Specialization', 'specialization', 'e.g. Luxury Residential')}
          {field('Services Offered', 'services', 'e.g. Architecture, Interior Design, Renovation')}
          {field('Working Areas', 'workingAreas', 'e.g. Mumbai, Pune, Bangalore')}
          <div className="msf-field">
            <label className="msf-label">Description</label>
            <textarea className="msf-textarea" rows={4} placeholder="Brief professional bio..." value={data.description} onChange={e => update({ description: e.target.value })} />
          </div>
        </div>
      );
      case 4: return (
        <div className="msf-step">
          <h2 className="msf-step-title">Upload Details</h2>
          <p className="msf-step-desc">Add photos to build credibility</p>
          <div className="msf-grid-2">
            <div className="msf-field">
              <label className="msf-label">Profile Photo</label>
              <div className="msf-upload-zone">
                <input type="file" accept="image/*" onChange={e => handleFileUpload('profilePhoto', e)} id="prof-photo" className="msf-file-input" />
                <label htmlFor="prof-photo" className="msf-upload-label" style={{ padding: 'var(--sp-6)' }}>
                  {data.profilePhoto ? <img src={data.profilePhoto.url} alt="Profile" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover' }} /> : <span className="msf-upload-icon">👤</span>}
                  <span className="msf-upload-text">{data.profilePhoto ? 'Change Photo' : 'Upload Photo'}</span>
                </label>
              </div>
            </div>
            <div className="msf-field">
              <label className="msf-label">Company Logo</label>
              <div className="msf-upload-zone">
                <input type="file" accept="image/*" onChange={e => handleFileUpload('companyLogo', e)} id="comp-logo" className="msf-file-input" />
                <label htmlFor="comp-logo" className="msf-upload-label" style={{ padding: 'var(--sp-6)' }}>
                  {data.companyLogo ? <img src={data.companyLogo.url} alt="Logo" style={{ width: 80, height: 80, borderRadius: 'var(--radius-md)', objectFit: 'contain' }} /> : <span className="msf-upload-icon">🏢</span>}
                  <span className="msf-upload-text">{data.companyLogo ? 'Change Logo' : 'Upload Logo'}</span>
                </label>
              </div>
            </div>
          </div>
          <div className="msf-field">
            <label className="msf-label">Portfolio Images</label>
            <div className="msf-upload-zone">
              <input type="file" accept="image/*" multiple onChange={e => handleFileUpload('portfolioImages', e, true)} id="portfolio-upload" className="msf-file-input" />
              <label htmlFor="portfolio-upload" className="msf-upload-label">
                <span className="msf-upload-icon">🖼️</span>
                <span className="msf-upload-text">Upload portfolio images</span>
                <span className="msf-upload-hint">Showcase past projects (JPG, PNG)</span>
              </label>
            </div>
            {data.portfolioImages.length > 0 && (
              <div className="msf-preview-grid">
                {data.portfolioImages.map((img, i) => (
                  <div key={i} className="msf-preview-item">
                    <img src={img.url} alt={img.name} />
                    <button className="msf-preview-remove" onClick={() => removePortfolio(i)}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
      case 5: return (
        <div className="msf-step">
          <h2 className="msf-step-title">Review & Submit</h2>
          <p className="msf-step-desc">Verify all details before submitting</p>
          <div className="msf-review-card">
            <h3 className="msf-review-section-title">👤 Basic Information</h3>
            <ReviewRow label="Name" value={data.name} />
            <ReviewRow label="Category" value={data.category} />
            <ReviewRow label="Experience" value={data.experience ? `${data.experience} years` : ''} />
            <ReviewRow label="Company" value={data.company} />
          </div>
          <div className="msf-review-card">
            <h3 className="msf-review-section-title">📞 Contact Details</h3>
            <ReviewRow label="Phone" value={data.phone} />
            <ReviewRow label="Email" value={data.email} />
            <ReviewRow label="Address" value={data.address} />
            <ReviewRow label="Location" value={`${data.locality}${data.locality && data.city ? ', ' : ''}${data.city}`} />
          </div>
          <div className="msf-review-card">
            <h3 className="msf-review-section-title">📋 Professional Profile</h3>
            <ReviewRow label="Specialization" value={data.specialization} />
            <ReviewRow label="Services" value={data.services} />
            <ReviewRow label="Working Areas" value={data.workingAreas} />
            {data.description && <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: 8 }}>{data.description}</p>}
          </div>
          <div className="msf-review-card">
            <h3 className="msf-review-section-title">📷 Uploads</h3>
            <ReviewRow label="Profile Photo" value={data.profilePhoto ? '✓ Uploaded' : '—'} />
            <ReviewRow label="Company Logo" value={data.companyLogo ? '✓ Uploaded' : '—'} />
            <ReviewRow label="Portfolio" value={`${data.portfolioImages.length} images`} />
            {(data.profilePhoto || data.portfolioImages.length > 0) && (
              <div className="msf-review-thumbs" style={{ marginTop: 8 }}>
                {data.profilePhoto && <img src={data.profilePhoto.url} alt="Profile" className="msf-review-thumb" style={{ borderRadius: '50%' }} />}
                {data.portfolioImages.slice(0, 3).map((img, i) => <img key={i} src={img.url} alt={img.name} className="msf-review-thumb" />)}
              </div>
            )}
          </div>
        </div>
      );
      default: return null;
    }
  };

  return (
    <>
      <Navbar />
      <div className="pp-page">
        <div className="pp-header">
          <motion.div className="pp-header-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag" style={{ color: 'var(--gold-light)' }}>ADD TO NETWORK</span>
            <h1 className="page-title">Add Professional</h1>
            <p className="page-subtitle">Add a verified professional to help homeowners and builders</p>
          </motion.div>
        </div>
        <div className="pp-form-wrapper">
          <div className="msf-layout">
            <aside className="msf-sidebar">
              <div className="msf-score-ring">
                <svg viewBox="0 0 100 100" className="msf-ring-svg">
                  <circle cx="50" cy="50" r="42" className="msf-ring-bg" />
                  <circle cx="50" cy="50" r="42" className="msf-ring-fill" style={{ strokeDasharray: `${score * 2.64} 264` }} />
                </svg>
                <div className="msf-score-text">
                  <span className="msf-score-num">{score}%</span>
                  <span className="msf-score-label">Complete</span>
                </div>
              </div>
              <nav className="msf-steps-nav">
                {STEPS.map(s => (
                  <button key={s.id} className={`msf-step-item${step === s.id ? ' active' : ''}${step > s.id ? ' done' : ''}`} onClick={() => goTo(s.id)}>
                    <span className="msf-step-icon">{step > s.id ? '✓' : s.icon}</span>
                    <span className="msf-step-label">{s.label}</span>
                  </button>
                ))}
              </nav>
            </aside>
            <div className="msf-main">
              <div className="msf-progress-bar">
                <div className="msf-progress-fill" style={{ width: `${(step / 5) * 100}%` }} />
              </div>
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div key={step} custom={dir} variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="msf-step-content">
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
              <div className="msf-actions">
                {step > 1 && <button className="btn-outline-small msf-btn-prev" onClick={prev}>← Previous</button>}
                <div className="msf-actions-right">
                  {step < 5 ? (
                    <button className="btn-primary-small msf-btn-next" onClick={next}>Next Step →</button>
                  ) : (
                    <button className="btn-primary msf-btn-submit" onClick={handleSubmit}>🚀 Submit Professional</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
