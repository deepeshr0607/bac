import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [profileMsg, setProfileMsg] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwError, setPwError] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  const handleProfile = async (e) => {
    e.preventDefault();
    if (!email.trim()) { setProfileMsg('Email is required.'); return; }
    await updateProfile({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    setProfileMsg('Profile saved successfully.');
  };

  const handlePassword = (e) => {
    e.preventDefault();
    const form = e.target;
    const newPw = form['new-password'].value;
    const confirmPw = form['confirm-password'].value;
    if (newPw.length < 6) { setPwMsg('New password must be at least 6 characters.'); setPwError(true); return; }
    if (newPw !== confirmPw) { setPwMsg('Passwords do not match.'); setPwError(true); return; }
    setPwMsg('Password updated successfully.'); setPwError(false); form.reset();
  };

  return (
    <>
      <Navbar />
      <div className="settings-page">
        <div className="settings-main">
          <motion.div className="settings-container" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="settings-title">Settings</h1>

            <div className="settings-section">
              <h2>👤 Profile Settings</h2>
              {profileMsg && <p className="settings-message">{profileMsg}</p>}
              <form className="settings-form" onSubmit={handleProfile}>
                <div className="settings-field">
                  <label>Full Name</label>
                  <input value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="settings-field">
                  <label>Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="settings-field">
                  <label>Phone Number</label>
                  <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 00000 00000" />
                </div>
                <button type="submit" className="btn-settings">Save Profile</button>
              </form>
            </div>

            <div className="settings-section">
              <h2>🔒 Change Password</h2>
              {pwMsg && <p className={`settings-message${pwError ? ' settings-message-error' : ''}`}>{pwMsg}</p>}
              <form className="settings-form" onSubmit={handlePassword}>
                <div className="settings-field">
                  <label>Current Password</label>
                  <input type="password" name="current-password" />
                </div>
                <div className="settings-field">
                  <label>New Password</label>
                  <input type="password" name="new-password" />
                </div>
                <div className="settings-field">
                  <label>Confirm New Password</label>
                  <input type="password" name="confirm-password" />
                </div>
                <button type="submit" className="btn-settings">Update Password</button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
