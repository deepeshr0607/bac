import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { professionalsAPI } from '../services/api';

const CATEGORIES = ['Builder', 'Architect', 'Interior Designer', 'Contractor', 'Legal Advisor', 'Property Consultant', 'Loan Agent'];

export default function EditProfessionalProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    category: '', experience: '', company: '', specialization: '', services: '', workingAreas: '',
    phone: '', address: '', city: '', locality: '',
    profilePhoto: null, companyLogo: null, portfolioImages: [],
    isPublic: true,
  });

  useEffect(() => {
    if (user?.professional) {
      const p = user.professional;
      setForm({
        category: p.category || '', experience: p.experience || '', company: p.company || '',
        specialization: p.specialization || '', services: p.services || '', workingAreas: p.workingAreas || '',
        phone: p.phone || '', address: p.address || '', city: p.city || '', locality: p.locality || '',
        profilePhoto: p.profilePhoto ? { url: p.profilePhoto } : null,
        companyLogo: p.companyLogo ? { url: p.companyLogo } : null,
        portfolioImages: (p.portfolioImages || []).map(url => ({ url, name: 'portfolio' })),
        isPublic: p.isPublic !== false,
      });
    }
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'professional') return <Navigate to="/dashboard" replace />;

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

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

  const handleSave = async (e) => {
    e.preventDefault();
    const professional = {
      category: form.category, experience: form.experience, company: form.company,
      specialization: form.specialization, services: form.services, workingAreas: form.workingAreas,
      phone: form.phone, address: form.address, city: form.city, locality: form.locality,
      isPublic: form.isPublic,
      profilePhoto: form.profilePhoto?.url || '',
      companyLogo: form.companyLogo?.url || '',
      portfolioImages: form.portfolioImages.map(p => p.url),
    };

    await updateProfile({ professional });

    // Update or create the public listing
    await professionalsAPI.updateByEmail(user.email, {
      name: user.name,
      role: form.category,
      location: `${form.locality}${form.locality && form.city ? ', ' : ''}${form.city}`,
      tags: [form.specialization, ...(form.services ? form.services.split(',').map(s => s.trim()) : [])].filter(Boolean).slice(0, 3),
      experience: form.experience,
      image: form.profilePhoto?.url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=c4a574&color=fff&size=200`,
      company: form.company,
      phone: form.phone,
      email: user.email,
      workingAreas: form.workingAreas,
      description: `${form.category} with ${form.experience || '0'} years of experience specializing in ${form.specialization || 'various services'}.`,
      companyLogo: form.companyLogo?.url || '',
      portfolioImages: form.portfolioImages.map(p => p.url),
      isPublic: form.isPublic,
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <Navbar />
      <div className="edit-prof-page">
        <div className="edit-prof-header">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag" style={{ color: 'var(--gold-light)' }}>PROFILE</span>
            <h1 className="page-title">Edit Professional Profile</h1>
            <p className="page-subtitle">Keep your profile updated to attract more clients</p>
          </motion.div>
        </div>

        <div className="edit-prof-container">
          <form className="edit-prof-form" onSubmit={handleSave}>
            <div className="edit-prof-card">
              <h3 className="edit-prof-section-title">👷 Professional Details</h3>
              <div className="auth-field">
                <label>Category</label>
                <div className="signup-chip-group">
                  {CATEGORIES.map(c => (
                    <button key={c} type="button" className={`signup-chip${form.category === c ? ' active' : ''}`} onClick={() => update('category', c)}>{c}</button>
                  ))}
                </div>
              </div>
              <div className="auth-row-2">
                <div className="auth-field"><label>Experience (years)</label><input type="number" value={form.experience} onChange={e => update('experience', e.target.value)} /></div>
                <div className="auth-field"><label>Company Name</label><input value={form.company} onChange={e => update('company', e.target.value)} /></div>
              </div>
              <div className="auth-field"><label>Specialization</label><input value={form.specialization} onChange={e => update('specialization', e.target.value)} /></div>
              <div className="auth-field"><label>Services Offered</label><input value={form.services} onChange={e => update('services', e.target.value)} /></div>
              <div className="auth-field"><label>Working Areas</label><input value={form.workingAreas} onChange={e => update('workingAreas', e.target.value)} /></div>
            </div>

            <div className="edit-prof-card">
              <h3 className="edit-prof-section-title">📞 Contact Details</h3>
              <div className="auth-row-2">
                <div className="auth-field"><label>Phone Number</label><input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} /></div>
                <div className="auth-field"><label>City</label><input value={form.city} onChange={e => update('city', e.target.value)} /></div>
              </div>
              <div className="auth-row-2">
                <div className="auth-field"><label>Office Address</label><input value={form.address} onChange={e => update('address', e.target.value)} /></div>
                <div className="auth-field"><label>Locality</label><input value={form.locality} onChange={e => update('locality', e.target.value)} /></div>
              </div>
            </div>

            <div className="edit-prof-card">
              <h3 className="edit-prof-section-title">📷 Uploads</h3>
              <div className="auth-row-2">
                <div className="auth-field">
                  <label>Profile Photo</label>
                  <div className="signup-upload-mini">
                    <input type="file" accept="image/*" onChange={e => handleFileUpload('profilePhoto', e)} id="edit-prof-photo" hidden />
                    <label htmlFor="edit-prof-photo" className="signup-upload-btn">
                      {form.profilePhoto ? <img src={form.profilePhoto.url} alt="Profile" className="signup-upload-preview" /> : '👤'}
                      <span>{form.profilePhoto ? 'Change' : 'Upload'}</span>
                    </label>
                  </div>
                </div>
                <div className="auth-field">
                  <label>Company Logo</label>
                  <div className="signup-upload-mini">
                    <input type="file" accept="image/*" onChange={e => handleFileUpload('companyLogo', e)} id="edit-comp-logo" hidden />
                    <label htmlFor="edit-comp-logo" className="signup-upload-btn">
                      {form.companyLogo ? <img src={form.companyLogo.url} alt="Logo" className="signup-upload-preview" style={{ borderRadius: 8 }} /> : '🏢'}
                      <span>{form.companyLogo ? 'Change' : 'Upload'}</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="auth-field">
                <label>Portfolio Images</label>
                <div className="signup-upload-mini" style={{ width: '100%' }}>
                  <input type="file" accept="image/*" multiple onChange={e => handleFileUpload('portfolioImages', e, true)} id="edit-portfolio" hidden />
                  <label htmlFor="edit-portfolio" className="signup-upload-btn" style={{ width: '100%' }}>🖼️ <span>Upload portfolio images</span></label>
                </div>
                {form.portfolioImages.length > 0 && (
                  <div className="signup-portfolio-previews">
                    {form.portfolioImages.map((img, i) => (
                      <div key={i} className="signup-portfolio-thumb"><img src={img.url} alt={img.name} /><button type="button" onClick={() => removePortfolio(i)}>×</button></div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="edit-prof-card">
              <h3 className="edit-prof-section-title">🌐 Visibility</h3>
              <label className="auth-checkbox signup-public-toggle">
                <input type="checkbox" checked={form.isPublic} onChange={e => update('isPublic', e.target.checked)} />
                <div>
                  <strong>Display my profile publicly and receive enquiries</strong>
                  <span className="signup-public-hint">Your profile will appear in the Professionals directory</span>
                </div>
              </label>
            </div>

            <div className="edit-prof-actions">
              <button type="submit" className="btn-primary">{saved ? '✓ Saved Successfully!' : '💾 Save Changes'}</button>
              <button type="button" className="btn-outline-small" onClick={() => navigate('/dashboard')}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
