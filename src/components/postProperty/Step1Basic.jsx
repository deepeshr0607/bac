const PURPOSES = ['Sell', 'Rent', 'PG'];
const CATEGORIES = ['Residential', 'Commercial'];
const TYPES = ['Flat', 'Villa', 'Plot', 'Farmhouse', 'Other'];

export default function Step1Basic({ data, update }) {
  const textField = (label, key, placeholder) => (
    <div className="msf-field">
      <label className="msf-label">{label}</label>
      <input
        className="msf-input"
        placeholder={placeholder}
        value={data[key] || ''}
        onChange={(e) => update({ [key]: e.target.value })}
      />
    </div>
  );

  return (
    <div className="msf-step">
      <h2 className="msf-step-title">Basic Details</h2>
      <p className="msf-step-desc">What kind of property are you listing?</p>

      <div className="msf-field">
        <label className="msf-label">I want to</label>
        <div className="msf-chip-group">
          {PURPOSES.map(p => (
            <button key={p} type="button"
              className={`msf-chip${data.purpose === p ? ' active' : ''}`}
              onClick={() => update({ purpose: p })}
            >{p}</button>
          ))}
        </div>
      </div>

      <div className="msf-field">
        <label className="msf-label">Property Category</label>
        <div className="msf-chip-group">
          {CATEGORIES.map(c => (
            <button key={c} type="button"
              className={`msf-chip${data.category === c ? ' active' : ''}`}
              onClick={() => update({ category: c })}
            >{c}</button>
          ))}
        </div>
      </div>

      <div className="msf-field">
        <label className="msf-label">Property Type</label>
        <div className="msf-chip-group">
          {TYPES.map(t => (
            <button key={t} type="button"
              className={`msf-chip${data.propertyType === t ? ' active' : ''}`}
              onClick={() => update({ propertyType: t })}
            >{t}</button>
          ))}
        </div>
      </div>

      {textField('Listing Title', 'title', 'e.g. Spacious 2BHK near Metro')}

      {data.purpose && data.category && data.propertyType && (
        <div className="msf-selection-summary">
          ✓ {data.purpose} a {data.category} {data.propertyType}
        </div>
      )}
    </div>
  );
}
