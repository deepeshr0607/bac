import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { propertiesAPI, recommendationsAPI } from '../services/api';
import PropertyCard from './PropertyCard';

const STEPS = 5;
const BUDGETS = ['₹10L–₹30L', '₹30L–₹60L', '₹60L–₹1Cr', '₹1Cr+'];
const TYPES = ['Flat', 'Villa', 'Plot', 'Commercial', 'PG'];
const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];
const PREFS = ['Near School', 'Near Metro', 'Near IT Park', 'Near Hospital', 'Luxury', 'Gated Community'];

const clampStep = (n) => Math.min(STEPS, Math.max(1, n));

function useTypingText(text, enabled, speedMs = 35) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!enabled) return;
    let i = 0;
    setOut('');
    const t = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, speedMs);
    return () => clearInterval(t);
  }, [text, enabled, speedMs]);
  return out;
}

export default function AIAssistantButton() {
  const [open, setOpen] = useState(false);
  const modalRef = useRef(null);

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
  const [results, setResults] = useState(null);

  const typed = useTypingText('Hi! Looking for a home?', open && step === 1 && !results, 32);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const { data, error } = await propertiesAPI.getAll();
      if (cancelled) return;
      setCitiesError(error);
      const uniq = Array.from(new Set((data || []).map((p) => (p?.city || '').trim()).filter(Boolean))).sort((a, b) =>
        a.localeCompare(b)
      );
      setCities(uniq);
      if (!selectedCity && uniq.length > 0) setSelectedCity(uniq[0]);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const progressPct = useMemo(() => Math.round((step / STEPS) * 100), [step]);

  const canNext = useMemo(() => {
    if (results) return true;
    if (step === 1) return !!selectedBudget;
    if (step === 2) return !!selectedCity;
    if (step === 3) return !!propertyType;
    if (step === 4) return !!bhk;
    return true;
  }, [results, step, selectedBudget, selectedCity, propertyType, bhk]);

  const togglePref = (pref) => {
    setPreferences((prev) => (prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]));
  };

  const reset = () => {
    setStep(1);
    setSelectedBudget('');
    setSelectedCity(cities[0] || '');
    setPropertyType('');
    setBhk('');
    setPreferences([]);
    setSubmitting(false);
    setSubmitError(null);
    setResults(null);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const data = await recommendationsAPI.recommend({
        budget: selectedBudget,
        city: selectedCity,
        propertyType,
        bhk,
        preferences,
      });
      setResults(Array.isArray(data) ? data : []);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : 'Failed to get recommendations');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <motion.button
        className="ai-fab"
        onClick={() => setOpen(true)}
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Open AI Property Assistant"
        title="AI Property Assistant"
      >
        AI
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="ai-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              ref={modalRef}
              className="ai-modal"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              role="dialog"
              aria-modal="true"
              aria-label="AI Property Assistant"
            >
              <div className="ai-header">
                <div>
                  <div className="ai-title">AI Property Assistant</div>
                  <div className="ai-subtitle">{results ? 'Here are your best matches' : `Step ${step} of ${STEPS}`}</div>
                </div>
                <button className="ai-close" onClick={() => setOpen(false)} aria-label="Close assistant">✕</button>
              </div>

              {!results && (
                <div className="ai-progress">
                  <div className="ai-progress-bar" style={{ width: `${progressPct}%` }} />
                </div>
              )}

              <div className="ai-body">
                {citiesError && !results ? (
                  <div className="auth-error" role="alert" style={{ marginBottom: 12 }}>
                    Could not load cities. {citiesError}
                  </div>
                ) : null}

                {submitError ? (
                  <div className="auth-error" role="alert" style={{ marginBottom: 12 }}>
                    {submitError}
                  </div>
                ) : null}

                {!results && (
                  <div className="ai-typing">
                    <span className="ai-dot" />
                    <span className="ai-text">{typed}</span>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {results ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {results.length === 0 ? (
                        <p className="dashboard-empty">No matches found. Try widening your budget or changing type/BHK.</p>
                      ) : (
                        <div className="ai-results">
                          {results.map((p) => (
                            <PropertyCard key={p.id} property={p} />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {step === 1 && (
                        <div>
                          <div className="ai-q">Budget</div>
                          <div className="ai-grid-2">
                            {BUDGETS.map((b) => (
                              <button
                                key={b}
                                className={`ai-chip${selectedBudget === b ? ' active' : ''}`}
                                onClick={() => setSelectedBudget(b)}
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 2 && (
                        <div>
                          <div className="ai-q">City</div>
                          <select className="ai-select" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                            {cities.length === 0 ? <option value="">No cities found</option> : null}
                            {cities.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {step === 3 && (
                        <div>
                          <div className="ai-q">Property Type</div>
                          <div className="ai-grid-3">
                            {TYPES.map((t) => (
                              <button
                                key={t}
                                className={`ai-chip${propertyType === t ? ' active' : ''}`}
                                onClick={() => setPropertyType(t)}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 4 && (
                        <div>
                          <div className="ai-q">BHK</div>
                          <div className="ai-grid-2">
                            {BHK_OPTIONS.map((o) => (
                              <button
                                key={o}
                                className={`ai-chip${bhk === o ? ' active' : ''}`}
                                onClick={() => setBhk(o)}
                              >
                                {o}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 5 && (
                        <div>
                          <div className="ai-q">Lifestyle Preferences</div>
                          <div className="ai-grid-2">
                            {PREFS.map((p) => {
                              const on = preferences.includes(p);
                              return (
                                <button key={p} className={`ai-chip${on ? ' active' : ''}`} onClick={() => togglePref(p)}>
                                  <span>{p}</span>
                                  <span style={{ fontWeight: 900 }}>{on ? '✓' : '+'}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="ai-footer">
                {results ? (
                  <>
                    <button className="btn-outline-small" onClick={reset}>Refine</button>
                    <button className="btn-primary-small" onClick={() => setOpen(false)}>Done</button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn-outline-small"
                      onClick={() => setStep((s) => clampStep(s - 1))}
                      disabled={step === 1}
                      style={{ opacity: step === 1 ? 0.5 : 1 }}
                    >
                      ← Back
                    </button>

                    {step < STEPS ? (
                      <button className="btn-primary-small" onClick={() => setStep((s) => clampStep(s + 1))} disabled={!canNext}>
                        Next →
                      </button>
                    ) : (
                      <button className="btn-primary" onClick={handleSubmit} disabled={!canNext || submitting} style={{ minWidth: 220 }}>
                        {submitting ? 'Finding…' : 'Find Matching Properties'}
                      </button>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

