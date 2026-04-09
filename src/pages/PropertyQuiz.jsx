import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { propertiesAPI, recommendationsAPI } from '../services/api';

const STEPS = 5;

const BUDGETS = ['₹10L–₹30L', '₹30L–₹60L', '₹60L–₹1Cr', '₹1Cr+'];
const TYPES = ['Flat', 'Villa', 'Plot', 'Commercial', 'PG'];
const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];
const PREFS = [
  'Near School',
  'Near Metro',
  'Near IT Park',
  'Near Hospital',
  'Gated Community',
  'Luxury Living',
];

function clampStep(n) {
  return Math.min(STEPS, Math.max(1, n));
}

export default function PropertyQuiz() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [bhk, setBhk] = useState('');
  const [preferences, setPreferences] = useState([]);

  const [cities, setCities] = useState([]);
  const [citiesError, setCitiesError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await propertiesAPI.getAll();
      if (cancelled) return;
      setCitiesError(error);
      const uniq = Array.from(
        new Set((data || []).map((p) => (p?.city || '').trim()).filter(Boolean))
      ).sort((a, b) => a.localeCompare(b));
      setCities(uniq);
      if (!selectedCity && uniq.length > 0) setSelectedCity(uniq[0]);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progressPct = useMemo(() => Math.round((step / STEPS) * 100), [step]);

  const canNext = useMemo(() => {
    if (step === 1) return !!selectedBudget;
    if (step === 2) return !!selectedCity;
    if (step === 3) return !!propertyType;
    if (step === 4) return !!bhk;
    if (step === 5) return preferences.length >= 0;
    return false;
  }, [step, selectedBudget, selectedCity, propertyType, bhk, preferences.length]);

  const next = () => setStep((s) => clampStep(s + 1));
  const back = () => setStep((s) => clampStep(s - 1));

  const togglePref = (pref) => {
    setPreferences((prev) => (prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const results = await recommendationsAPI.recommend({
        budget: selectedBudget,
        city: selectedCity,
        propertyType,
        bhk,
        preferences,
      });
      navigate('/recommended-properties', {
        state: {
          criteria: { budget: selectedBudget, city: selectedCity, propertyType, bhk, preferences },
          results: Array.isArray(results) ? results : [],
        },
      });
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Failed to get recommendations');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <section className="page-header">
          <motion.div
            className="page-header-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="section-tag">AI QUIZ</span>
            <h1 className="page-title">Find Your Perfect Property</h1>
            <p className="page-subtitle">Answer a few quick questions. We’ll recommend the best matches.</p>
          </motion.div>
        </section>

        <section style={{ maxWidth: 980, margin: '0 auto', padding: '0 var(--sp-12) var(--sp-16)' }}>
          <div
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-lg)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: 'var(--sp-8) var(--sp-10)', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
                <h2 style={{ fontSize: 'var(--fs-2xl)', fontWeight: 800 }}>Property Recommendation Quiz</h2>
                <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>Step {step} of {STEPS}</span>
              </div>

              <div style={{ marginTop: 14, height: 10, background: 'rgba(44,62,80,.08)', borderRadius: 999 }}>
                <div
                  style={{
                    width: `${progressPct}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: 'linear-gradient(135deg,var(--gold),var(--gold-dark))',
                    transition: 'width .35s ease',
                  }}
                />
              </div>
            </div>

            <div style={{ padding: 'var(--sp-10)' }}>
              {(citiesError && step === 2) ? (
                <div className="auth-error" role="alert" style={{ marginBottom: 'var(--sp-6)' }}>
                  Could not load cities. {citiesError}
                </div>
              ) : null}

              {submitError ? (
                <div className="auth-error" role="alert" style={{ marginBottom: 'var(--sp-6)' }}>
                  {submitError}
                </div>
              ) : null}

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 1 && (
                    <div>
                      <h3 style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, marginBottom: 10 }}>Budget</h3>
                      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>Pick a budget range that feels comfortable.</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                        {BUDGETS.map((b) => (
                          <button
                            key={b}
                            className="btn-outline-small"
                            onClick={() => setSelectedBudget(b)}
                            style={{
                              borderColor: selectedBudget === b ? 'var(--gold)' : 'var(--border)',
                              background: selectedBudget === b ? 'rgba(196,165,116,.15)' : 'transparent',
                              fontWeight: 800,
                              padding: '14px 16px',
                              borderRadius: 'var(--radius-lg)',
                            }}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h3 style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, marginBottom: 10 }}>City</h3>
                      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>Where do you want to buy or rent?</p>
                      <div className="form-group" style={{ maxWidth: 520 }}>
                        <label>Choose City</label>
                        <select className="form-input" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                          {cities.length === 0 ? <option value="">No cities found</option> : null}
                          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div>
                      <h3 style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, marginBottom: 10 }}>Property Type</h3>
                      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>What kind of property are you looking for?</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
                        {TYPES.map((t) => (
                          <button
                            key={t}
                            className="btn-outline-small"
                            onClick={() => setPropertyType(t)}
                            style={{
                              borderColor: propertyType === t ? 'var(--gold)' : 'var(--border)',
                              background: propertyType === t ? 'rgba(196,165,116,.15)' : 'transparent',
                              fontWeight: 800,
                              padding: '14px 16px',
                              borderRadius: 'var(--radius-lg)',
                            }}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div>
                      <h3 style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, marginBottom: 10 }}>BHK</h3>
                      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>Choose your ideal configuration.</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                        {BHK_OPTIONS.map((o) => (
                          <button
                            key={o}
                            className="btn-outline-small"
                            onClick={() => setBhk(o)}
                            style={{
                              borderColor: bhk === o ? 'var(--gold)' : 'var(--border)',
                              background: bhk === o ? 'rgba(196,165,116,.15)' : 'transparent',
                              fontWeight: 800,
                              padding: '14px 16px',
                              borderRadius: 'var(--radius-lg)',
                            }}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div>
                      <h3 style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, marginBottom: 10 }}>Lifestyle Preferences</h3>
                      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>Select what matters to you. (Optional)</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                        {PREFS.map((p) => {
                          const on = preferences.includes(p);
                          return (
                            <button
                              key={p}
                              type="button"
                              className="btn-outline-small"
                              onClick={() => togglePref(p)}
                              style={{
                                textAlign: 'left',
                                borderColor: on ? 'var(--gold)' : 'var(--border)',
                                background: on ? 'rgba(196,165,116,.15)' : 'transparent',
                                fontWeight: 750,
                                padding: '12px 14px',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 12,
                              }}
                            >
                              <span>{p}</span>
                              <span style={{ fontWeight: 900 }}>{on ? '✓' : '+'}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  marginTop: 'var(--sp-10)',
                  flexWrap: 'wrap',
                }}
              >
                <button className="btn-outline-small" onClick={back} disabled={step === 1} style={{ opacity: step === 1 ? 0.5 : 1 }}>
                  ← Back
                </button>

                {step < STEPS ? (
                  <button className="btn-primary-small" onClick={next} disabled={!canNext}>
                    Next →
                  </button>
                ) : (
                  <button className="btn-primary" onClick={handleSubmit} disabled={submitting || !canNext} style={{ minWidth: 220 }}>
                    {submitting ? 'Finding matches…' : 'Find My Property'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

