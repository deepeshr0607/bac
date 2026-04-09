export default function Step2Location({ data, update }) {
  const field = (label, key, placeholder) => (
    <div className="msf-field">
      <label className="msf-label">{label}</label>
      <input className="msf-input" placeholder={placeholder} value={data[key]} onChange={e => update({ [key]: e.target.value })} />
    </div>
  );

  return (
    <div className="msf-step">
      <h2 className="msf-step-title">Location Details</h2>
      <p className="msf-step-desc">Where is your property located?</p>

      <div className="msf-grid-2">
        {field('City', 'city', 'e.g. Mumbai')}
        {field('Locality', 'locality', 'e.g. Andheri West')}
      </div>
      <div className="msf-grid-2">
        {field('Sub Locality', 'subLocality', 'e.g. DN Nagar')}
        {field('Apartment / Society Name', 'apartmentName', 'e.g. Lodha Supremus')}
      </div>
      {field('House / Flat Number', 'houseNumber', 'e.g. A-1204')}

      {data.city && data.locality && (
        <div className="msf-selection-summary">
          📍 {data.houseNumber && `${data.houseNumber}, `}{data.apartmentName && `${data.apartmentName}, `}{data.locality}, {data.city}
        </div>
      )}
    </div>
  );
}
