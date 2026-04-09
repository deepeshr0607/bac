import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Step1Basic from './Step1Basic';
import Step2Location from './Step2Location';
import Step3Profile from './Step3Profile';
import Step4Photos from './Step4Photos';
import Step5Amenities from './Step5Amenities';
import Step6Review from './Step6Review';

const STEPS = [
  { id: 1, label: 'Basic Details', icon: '🏠' },
  { id: 2, label: 'Location', icon: '📍' },
  { id: 3, label: 'Property Profile', icon: '📋' },
  { id: 4, label: 'Photos', icon: '📷' },
  { id: 5, label: 'Amenities', icon: '✨' },
  { id: 6, label: 'Review & Submit', icon: '✅' },
];

const initialFormData = {
  purpose: '',
  category: '',
  propertyType: '',
  title: '',
  city: '',
  locality: '',
  subLocality: '',
  apartmentName: '',
  houseNumber: '',
  carpetArea: '',
  bedrooms: '',
  bathrooms: '',
  balconies: '',
  floorNumber: '',
  totalFloors: '',
  availability: '',
  ownership: '',
  price: '',
  pricePerSqft: '',
  images: [],
  videos: [],
  amenities: [],
  description: '',
  // Rent-specific / PG-specific (stored in description for now)
  rentDeposit: '',
  rentPreferredTenants: '',
  pgSharingType: '',
  pgFoodIncluded: '',
  pgFor: '',
};

function calcScore(data) {
  const fields = [
    data.purpose, data.category, data.propertyType, data.city, data.locality,
    data.carpetArea, data.bedrooms, data.bathrooms, data.price, data.ownership,
    data.availability, data.apartmentName, data.houseNumber, data.balconies,
    data.floorNumber, data.totalFloors, data.pricePerSqft, data.subLocality,
    data.description,
  ];
  const filled = fields.filter(f => f && String(f).trim() !== '').length;
  const hasImages = data.images.length > 0 ? 1 : 0;
  const hasAmenities = data.amenities.length > 0 ? 1 : 0;
  return Math.min(100, Math.round(((filled + hasImages + hasAmenities) / (fields.length + 2)) * 100));
}

export default function MultiStepForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [direction, setDirection] = useState(1);

  const update = (fields) => setFormData(prev => ({ ...prev, ...fields }));
  const score = calcScore(formData);

  const next = () => { if (step < 6) { setDirection(1); setStep(s => s + 1); } };
  const prev = () => { if (step > 1) { setDirection(-1); setStep(s => s - 1); } };
  const goTo = (s) => { setDirection(s > step ? 1 : -1); setStep(s); };

  const handleSubmit = () => {
    const purposeNormalized =
      String(formData.purpose || '').toLowerCase() === 'sell' ? 'buy' : String(formData.purpose || '').toLowerCase();

    const extraLines = [];
    if (purposeNormalized === 'rent') {
      if (formData.rentDeposit) extraLines.push(`Security Deposit: ₹${formData.rentDeposit}`);
      if (formData.rentPreferredTenants) extraLines.push(`Preferred Tenants: ${formData.rentPreferredTenants}`);
    }
    if (purposeNormalized === 'pg') {
      if (formData.pgSharingType) extraLines.push(`Sharing Type: ${formData.pgSharingType}`);
      if (formData.pgFoodIncluded) extraLines.push(`Food Included: ${formData.pgFoodIncluded}`);
      if (formData.pgFor) extraLines.push(`PG For: ${formData.pgFor}`);
    }

    const property = {
      id: 'prop_' + Date.now(),
      user_id: '',
      purpose: purposeNormalized,
      property_type: formData.propertyType,
      category: formData.category,
      title: formData.title,
      city: formData.city,
      locality: formData.locality,
      sub_locality: formData.subLocality,
      apartment_name: formData.apartmentName,
      house_number: formData.houseNumber,
      carpet_area: formData.carpetArea,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      balconies: formData.balconies,
      floor_number: formData.floorNumber,
      total_floors: formData.totalFloors,
      availability: formData.availability,
      ownership: formData.ownership,
      price: formData.price,
      price_per_sqft: formData.pricePerSqft,
      amenities: formData.amenities,
      images: formData.images,
      videos: formData.videos,
      description: [formData.description, extraLines.length ? `\n\n---\n${extraLines.join('\n')}` : ''].join(''),
      created_at: new Date().toISOString(),
    };
    onSubmit?.(property);
  };

  const stepVariants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  const renderStep = () => {
    switch (step) {
      case 1: return <Step1Basic data={formData} update={update} />;
      case 2: return <Step2Location data={formData} update={update} />;
      case 3: return <Step3Profile data={formData} update={update} />;
      case 4: return <Step4Photos data={formData} update={update} />;
      case 5: return <Step5Amenities data={formData} update={update} />;
      case 6: return <Step6Review data={formData} />;
      default: return null;
    }
  };

  return (
    <div className="msf-layout">
      {/* Left sidebar stepper */}
      <aside className="msf-sidebar">
        <div className="msf-score-ring">
          <svg viewBox="0 0 100 100" className="msf-ring-svg">
            <circle cx="50" cy="50" r="42" className="msf-ring-bg" />
            <circle cx="50" cy="50" r="42" className="msf-ring-fill"
              style={{ strokeDasharray: `${score * 2.64} 264` }} />
          </svg>
          <div className="msf-score-text">
            <span className="msf-score-num">{score}%</span>
            <span className="msf-score-label">Complete</span>
          </div>
        </div>

        <nav className="msf-steps-nav">
          {STEPS.map(s => (
            <button
              key={s.id}
              className={`msf-step-item${step === s.id ? ' active' : ''}${step > s.id ? ' done' : ''}`}
              onClick={() => goTo(s.id)}
            >
              <span className="msf-step-icon">{step > s.id ? '✓' : s.icon}</span>
              <span className="msf-step-label">{s.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Right form area */}
      <div className="msf-main">
        <div className="msf-progress-bar">
          <div className="msf-progress-fill" style={{ width: `${(step / 6) * 100}%` }} />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="msf-step-content"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <div className="msf-actions">
          {step > 1 && (
            <button className="btn-outline-small msf-btn-prev" onClick={prev}>← Previous</button>
          )}
          <div className="msf-actions-right">
            {step < 6 ? (
              <button className="btn-primary-small msf-btn-next" onClick={next}>Next Step →</button>
            ) : (
              <button className="btn-primary msf-btn-submit" onClick={handleSubmit}>🚀 Submit Property</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
