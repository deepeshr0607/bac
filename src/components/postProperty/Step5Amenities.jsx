const AMENITIES = [
  { key: 'lift', label: 'Lift', icon: '🛗' },
  { key: 'parking', label: 'Parking', icon: '🅿️' },
  { key: 'gym', label: 'Gym', icon: '💪' },
  { key: 'pool', label: 'Swimming Pool', icon: '🏊' },
  { key: 'security', label: 'Security', icon: '🔒' },
  { key: 'power', label: 'Power Backup', icon: '⚡' },
  { key: 'water', label: 'Water Supply', icon: '💧' },
  { key: 'garden', label: 'Garden', icon: '🌳' },
  { key: 'clubhouse', label: 'Clubhouse', icon: '🏛️' },
  { key: 'playground', label: 'Playground', icon: '🎮' },
  { key: 'cctv', label: 'CCTV', icon: '📹' },
  { key: 'intercom', label: 'Intercom', icon: '📞' },
];

export default function Step5Amenities({ data, update }) {
  const toggle = (key) => {
    const current = data.amenities || [];
    const next = current.includes(key) ? current.filter(a => a !== key) : [...current, key];
    update({ amenities: next });
  };

  return (
    <div className="msf-step">
      <h2 className="msf-step-title">Amenities</h2>
      <p className="msf-step-desc">Select the amenities available in your property</p>

      <div className="msf-amenities-grid">
        {AMENITIES.map(a => (
          <button
            key={a.key}
            type="button"
            className={`msf-amenity-card${(data.amenities || []).includes(a.key) ? ' active' : ''}`}
            onClick={() => toggle(a.key)}
          >
            <span className="msf-amenity-icon">{a.icon}</span>
            <span className="msf-amenity-label">{a.label}</span>
            {(data.amenities || []).includes(a.key) && <span className="msf-amenity-check">✓</span>}
          </button>
        ))}
      </div>

      <div className="msf-field" style={{ marginTop: 24 }}>
        <label className="msf-label">Additional Description (Optional)</label>
        <textarea
          className="msf-textarea"
          rows={4}
          placeholder="Describe any other features or highlights of your property..."
          value={data.description || ''}
          onChange={e => update({ description: e.target.value })}
        />
      </div>

      {(data.amenities || []).length > 0 && (
        <div className="msf-selection-summary">
          ✓ {data.amenities.length} amenities selected
        </div>
      )}
    </div>
  );
}
