import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { professionalsAPI } from '../services/api';

const CATEGORIES = ['Builder', 'Architect', 'Interior Designer', 'Contractor', 'Legal Advisor', 'Property Consultant', 'Loan Agent'];

const ROLES = [
  { value: 'owner', label: 'Property Owner', icon: '🏠', desc: 'List and manage your properties' },
  { value: 'buyer', label: 'Buyer / Tenant', icon: '🔑', desc: 'Search and enquire properties' },
  { value: 'professional', label: 'Professional', icon: '👷', desc: 'Offer your services to clients' },
];

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=basic, 2=professional details (if role=professional)
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '', role: '', terms: false,
    // Professional fields
    category: '', experience: '', company: '', specialization: '', services: '', workingAreas: '',
    phone: '', address: '', city: '', locality: '',
    profilePhoto: null, companyLogo: null, portfolioImages: [],
    isPublic: true,
  });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (key, val) => setForm(p => ({ ...p, [key]: val }));

  const handleFileUpload = (key, e, multiple = false) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (multiple) {
      const previews = files.map(f => ({ name: f.name, url: URL.createObjectURL(f) }));
      update(key, [...(form[key] || []), ...previews]);
    } else {
      update(key, { name: files[0].name, url: URL.createObjectURL(files[0]) });
    }
    e.target.value = '';
  };

  const removePortfolio = (idx) => update('portfolioImages', form.portfolioImages.filter((_, i) => i !== idx));

  const validateStep1 = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.';
    if (!form.role) errs.role = 'Please select your role.';
    if (!form.terms) errs.terms = 'You must agree to the terms.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleStep1 = (e) => {
    e.preventDefault();
    if (!validateStep1()) return;
    if (form.role === 'professional') {
      setStep(2);
    } else {
      finishSignup();
    }
  };

  const handleStep2 = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.category) errs.category = 'Select a category.';
    if (!form.phone.trim()) errs.phone = 'Phone number is required.';
    if (!form.city.trim()) errs.city = 'City is required.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    await finishSignup();
  };

  const finishSignup = async () => {
    const userData = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
    };

    if (form.role === 'professional') {
      // Send professional fields flat for backend
      userData.category = form.category;
      userData.experience = form.experience;
      userData.company = form.company;
      userData.specialization = form.specialization;
      userData.services = form.services;
      userData.workingAreas = form.workingAreas;
      userData.phone = form.phone;
      userData.address = form.address;
      userData.city = form.city;
      userData.locality = form.locality;
      userData.isPublic = form.isPublic;
      userData.profilePhoto = form.profilePhoto;
      userData.companyLogo = form.companyLogo;
      userData.portfolioImages = form.portfolioImages;

      // Also create public professional listing (localStorage for now)
      if (form.isPublic) {
        const prof = {
          name: form.name.trim(),
          role: form.category,
          location: `${form.locality}${form.locality && form.city ? ', ' : ''}${form.city}`,
          tags: [form.specialization, ...(form.services ? form.services.split(',').map(s => s.trim()) : [])].filter(Boolean).slice(0, 3),
          experience: form.experience,
          projects: 0,
          rating: '—',
          reviews: 0,
          image: form.profilePhoto?.url || `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=c4a574&color=fff&size=200`,
          company: form.company,
          phone: form.phone,
          email: form.email.trim(),
          workingAreas: form.workingAreas,
          description: `${form.category} with ${form.experience || '0'} years of experience specializing in ${form.specialization || 'various services'}.`,
          companyLogo: form.companyLogo?.url || '',
          portfolioImages: form.portfolioImages.map(p => p.url),
          isPublic: true,
          addedBy: form.email.trim(),
          created_at: new Date().toISOString(),
        };
        await professionalsAPI.create(prof);
      }
    }

    try {
      await signup(userData);
      navigate('/home');
    } catch (err) {
      setErrors({ general: err.message || 'Signup failed. Please try again.' });
    }
  };

  const stepVariants = {
    enter: { x: 60, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -60, opacity: 0 },
  };

  return (
    <div className="auth-split">
      <div className="auth-panel auth-panel-left">
        <div className="auth-panel-overlay" />
        <div className="auth-panel-content">
          <div className="auth-logo"><span className="logo-icon">◆</span> BrickBase</div>
          <p className="auth-tagline">{step === 1 ? 'Join BrickBase' : 'Professional Profile'}</p>
          <p className="auth-panel-text">{step === 1 ? 'Create an account and start building your dreams today.' : 'Set up your professional profile to receive enquiries from clients.'}</p>
          {step === 2 && (
            <div className="auth-steps-indicator">
              <span className="auth-step-dot done">✓</span>
              <span className="auth-step-line" />
              <span className="auth-step-dot active">2</span>
            </div>
          )}
        </div>
      </div>
      <motion.div className="auth-panel auth-panel-form" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <div className="auth-card" style={step === 2 ? { maxWidth: 520 } : {}}>
          <div className="auth-logo-mobile" style={{ marginBottom: 16 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '1.4rem', fontWeight: 700, color: 'var(--navy)' }}>
              <span className="logo-icon">◆</span> BrickBase
            </Link>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div key="step1" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <h1 className="auth-heading">Create Account</h1>
                <p className="auth-subheading">Fill in your details to get started</p>

                <form className="auth-form" onSubmit={handleStep1}>
                  <div className="auth-field">
                    <label>Full Name</label>
                    <input placeholder="John Doe" value={form.name} onChange={e => update('name', e.target.value)} className={errors.name ? 'error' : ''} />
                    <span className="auth-error">{errors.name || ''}</span>
                  </div>
                  <div className="auth-field">
                    <label>Email</label>
                    <input type="email" placeholder="you@example.com" value={form.email} onChange={e => update('email', e.target.value)} className={errors.email ? 'error' : ''} />
                    <span className="auth-error">{errors.email || ''}</span>
                  </div>
                  <div className="auth-field">
                    <label>Password</label>
                    <div className="auth-password-wrap">
                      <input type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => update('password', e.target.value)} className={errors.password ? 'error' : ''} />
                      <button type="button" className="auth-toggle-password" onClick={() => setShowPw(!showPw)}>
                        <span className="auth-eye">{showPw ? 'Hide' : 'Show'}</span>
                      </button>
                    </div>
                    <span className="auth-error">{errors.password || ''}</span>
                  </div>
                  <div className="auth-field">
                    <label>Confirm Password</label>
                    <input type="password" placeholder="••••••••" value={form.confirm} onChange={e => update('confirm', e.target.value)} className={errors.confirm ? 'error' : ''} />
                    <span className="auth-error">{errors.confirm || ''}</span>
                  </div>

                  {/* Role Selection */}
                  <div className="auth-field">
                    <label>Register As</label>
                    <div className="signup-role-grid">
                      {ROLES.map(r => (
                        <button key={r.value} type="button" className={`signup-role-card${form.role === r.value ? ' active' : ''}`} onClick={() => update('role', r.value)}>
                          <span className="signup-role-icon">{r.icon}</span>
                          <span className="signup-role-label">{r.label}</span>
                          <span className="signup-role-desc">{r.desc}</span>
                        </button>
                      ))}
                    </div>
                    <span className="auth-error">{errors.role || ''}</span>
                  </div>

                  <div>
                    <label className="auth-checkbox">
                      <input type="checkbox" checked={form.terms} onChange={e => update('terms', e.target.checked)} />
                      I agree to the <a href="#" className="auth-link-inline">Terms of Service</a> and <a href="#" className="auth-link-inline">Privacy Policy</a>
                    </label>
                    <span className="auth-error">{errors.terms || ''}</span>
                  </div>
                  <button type="submit" className="btn-auth btn-auth-primary">
                    {form.role === 'professional' ? 'Next — Professional Details →' : 'Create Account'}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="step2" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <button type="button" className="signup-back-btn" onClick={() => setStep(1)}>← Back to Account Details</button>
                <h1 className="auth-heading">Professional Profile</h1>
                <p className="auth-subheading">Tell us about your expertise — this helps clients find you</p>

                <form className="auth-form" onSubmit={handleStep2}>
                  {/* Category */}
                  <div className="auth-field">
                    <label>Professional Category *</label>
                    <div className="signup-chip-group">
                      {CATEGORIES.map(c => (
                        <button key={c} type="button" className={`signup-chip${form.category === c ? ' active' : ''}`} onClick={() => update('category', c)}>{c}</button>
                      ))}
                    </div>
                    <span className="auth-error">{errors.category || ''}</span>
                  </div>

                  <div className="auth-row-2">
                    <div className="auth-field">
                      <label>Experience (years)</label>
                      <input type="number" placeholder="e.g. 10" value={form.experience} onChange={e => update('experience', e.target.value)} />
                    </div>
                    <div className="auth-field">
                      <label>Company Name</label>
                      <input placeholder="e.g. Mehta Associates" value={form.company} onChange={e => update('company', e.target.value)} />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label>Specialization</label>
                    <input placeholder="e.g. Luxury Residential, Green Buildings" value={form.specialization} onChange={e => update('specialization', e.target.value)} />
                  </div>
                  <div className="auth-field">
                    <label>Services Offered</label>
                    <input placeholder="e.g. Architecture, Interior Design, Renovation" value={form.services} onChange={e => update('services', e.target.value)} />
                  </div>
                  <div className="auth-field">
                    <label>Working Areas</label>
                    <input placeholder="e.g. Mumbai, Pune, Bangalore" value={form.workingAreas} onChange={e => update('workingAreas', e.target.value)} />
                  </div>

                  <div className="signup-section-divider"><span>Contact Details</span></div>

                  <div className="auth-row-2">
                    <div className="auth-field">
                      <label>Phone Number *</label>
                      <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => update('phone', e.target.value)} className={errors.phone ? 'error' : ''} />
                      <span className="auth-error">{errors.phone || ''}</span>
                    </div>
                    <div className="auth-field">
                      <label>City *</label>
                      <input placeholder="e.g. Mumbai" value={form.city} onChange={e => update('city', e.target.value)} className={errors.city ? 'error' : ''} />
                      <span className="auth-error">{errors.city || ''}</span>
                    </div>
                  </div>
                  <div className="auth-row-2">
                    <div className="auth-field">
                      <label>Office Address</label>
                      <input placeholder="e.g. 12, MG Road, Suite 5" value={form.address} onChange={e => update('address', e.target.value)} />
                    </div>
                    <div className="auth-field">
                      <label>Locality</label>
                      <input placeholder="e.g. Andheri West" value={form.locality} onChange={e => update('locality', e.target.value)} />
                    </div>
                  </div>

                  <div className="signup-section-divider"><span>Profile Uploads</span></div>

                  <div className="auth-row-2">
                    <div className="auth-field">
                      <label>Profile Photo</label>
                      <div className="signup-upload-mini">
                        <input type="file" accept="image/*" onChange={e => handleFileUpload('profilePhoto', e)} id="prof-photo-signup" hidden />
                        <label htmlFor="prof-photo-signup" className="signup-upload-btn">
                          {form.profilePhoto ? <img src={form.profilePhoto.url} alt="Profile" className="signup-upload-preview" /> : '👤'}
                          <span>{form.profilePhoto ? 'Change' : 'Upload'}</span>
                        </label>
                      </div>
                    </div>
                    <div className="auth-field">
                      <label>Company Logo</label>
                      <div className="signup-upload-mini">
                        <input type="file" accept="image/*" onChange={e => handleFileUpload('companyLogo', e)} id="comp-logo-signup" hidden />
                        <label htmlFor="comp-logo-signup" className="signup-upload-btn">
                          {form.companyLogo ? <img src={form.companyLogo.url} alt="Logo" className="signup-upload-preview" style={{ borderRadius: 8 }} /> : '🏢'}
                          <span>{form.companyLogo ? 'Change' : 'Upload'}</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="auth-field">
                    <label>Portfolio Images</label>
                    <div className="signup-upload-mini" style={{ width: '100%' }}>
                      <input type="file" accept="image/*" multiple onChange={e => handleFileUpload('portfolioImages', e, true)} id="portfolio-signup" hidden />
                      <label htmlFor="portfolio-signup" className="signup-upload-btn" style={{ width: '100%' }}>
                        🖼️ <span>Upload portfolio images</span>
                      </label>
                    </div>
                    {form.portfolioImages.length > 0 && (
                      <div className="signup-portfolio-previews">
                        {form.portfolioImages.map((img, i) => (
                          <div key={i} className="signup-portfolio-thumb">
                            <img src={img.url} alt={img.name} />
                            <button type="button" onClick={() => removePortfolio(i)}>×</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="signup-section-divider"><span>Visibility</span></div>

                  <label className="auth-checkbox signup-public-toggle">
                    <input type="checkbox" checked={form.isPublic} onChange={e => update('isPublic', e.target.checked)} />
                    <div>
                      <strong>Display my profile publicly and receive enquiries</strong>
                      <span className="signup-public-hint">Your profile will appear in the Professionals directory</span>
                    </div>
                  </label>

                  <button type="submit" className="btn-auth btn-auth-primary">🚀 Create Professional Account</button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="auth-switch">Already have an account? <Link to="/login" className="auth-link-cta">Sign In</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
