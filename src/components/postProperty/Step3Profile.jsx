const AVAILABILITY = ['Ready to Move', 'Under Construction', 'Upcoming'];
const OWNERSHIP = ['Freehold', 'Leasehold', 'Co-operative Society', 'Power of Attorney'];
const PREFERRED_TENANTS = ['Family', 'Bachelors', 'Anyone'];
const PG_SHARING = ['Single', 'Double', 'Triple'];
const PG_FOOD = ['Breakfast', 'Breakfast + Dinner', 'All 3 Meals', 'Not Included'];
const PG_FOR = ['Male', 'Female', 'Any'];

export default function Step3Profile({ data, update }) {
  const purpose = String(data.purpose || '').toLowerCase(); // sell/rent/pg (pre-normalization)

  const field = (label, key, placeholder, type = 'text') => (
    <div className="msf-field">
      <label className="msf-label">{label}</label>
      <input className="msf-input" type={type} placeholder={placeholder} value={data[key]} onChange={e => update({ [key]: e.target.value })} />
    </div>
  );

  return (
    <div className="msf-step">
      <h2 className="msf-step-title">Property Profile</h2>
      <p className="msf-step-desc">
        {purpose === 'pg'
          ? 'Add PG-specific details (sharing, food, deposit)'
          : purpose === 'rent'
            ? 'Add rental details (rent, deposit, tenants)'
            : 'Tell us more about your property specifications'}
      </p>

      {/* Common fields */}
      <div className="msf-grid-2">
        {field('Carpet Area (sq.ft)', 'carpetArea', 'e.g. 1200', 'number')}
        {field('Bedrooms', 'bedrooms', 'e.g. 3', 'number')}
      </div>
      <div className="msf-grid-2">
        {field('Bathrooms', 'bathrooms', 'e.g. 2', 'number')}
        {field('Balconies', 'balconies', 'e.g. 1', 'number')}
      </div>

      {/* Sell-only fields */}
      {purpose !== 'rent' && purpose !== 'pg' && (
        <>
          <div className="msf-grid-2">
            {field('Floor Number', 'floorNumber', 'e.g. 12', 'number')}
            {field('Total Floors', 'totalFloors', 'e.g. 25', 'number')}
          </div>

          <div className="msf-field">
            <label className="msf-label">Availability Status</label>
            <div className="msf-chip-group">
              {AVAILABILITY.map(a => (
                <button key={a} type="button"
                  className={`msf-chip${data.availability === a ? ' active' : ''}`}
                  onClick={() => update({ availability: a })}
                >{a}</button>
              ))}
            </div>
          </div>

          <div className="msf-field">
            <label className="msf-label">Ownership Type</label>
            <div className="msf-chip-group">
              {OWNERSHIP.map(o => (
                <button key={o} type="button"
                  className={`msf-chip${data.ownership === o ? ' active' : ''}`}
                  onClick={() => update({ ownership: o })}
                >{o}</button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Rent fields */}
      {purpose === 'rent' && (
        <>
          <div className="msf-grid-2">
            {field('Monthly Rent (₹)', 'price', 'e.g. 25000', 'number')}
            {field('Security Deposit (₹)', 'rentDeposit', 'e.g. 150000', 'number')}
          </div>

          <div className="msf-field">
            <label className="msf-label">Preferred Tenants</label>
            <div className="msf-chip-group">
              {PREFERRED_TENANTS.map(t => (
                <button key={t} type="button"
                  className={`msf-chip${data.rentPreferredTenants === t ? ' active' : ''}`}
                  onClick={() => update({ rentPreferredTenants: t })}
                >{t}</button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* PG fields */}
      {purpose === 'pg' && (
        <>
          <div className="msf-grid-2">
            {field('Monthly Rent (₹)', 'price', 'e.g. 12000', 'number')}
            {field('Security Deposit (₹)', 'rentDeposit', 'e.g. 24000', 'number')}
          </div>

          <div className="msf-field">
            <label className="msf-label">Sharing Type</label>
            <div className="msf-chip-group">
              {PG_SHARING.map(s => (
                <button key={s} type="button"
                  className={`msf-chip${data.pgSharingType === s ? ' active' : ''}`}
                  onClick={() => update({ pgSharingType: s })}
                >{s}</button>
              ))}
            </div>
          </div>

          <div className="msf-field">
            <label className="msf-label">Food Included</label>
            <div className="msf-chip-group">
              {PG_FOOD.map(f => (
                <button key={f} type="button"
                  className={`msf-chip${data.pgFoodIncluded === f ? ' active' : ''}`}
                  onClick={() => update({ pgFoodIncluded: f })}
                >{f}</button>
              ))}
            </div>
          </div>

          <div className="msf-field">
            <label className="msf-label">PG For</label>
            <div className="msf-chip-group">
              {PG_FOR.map(g => (
                <button key={g} type="button"
                  className={`msf-chip${data.pgFor === g ? ' active' : ''}`}
                  onClick={() => update({ pgFor: g })}
                >{g}</button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Sell price fields */}
      {purpose !== 'rent' && purpose !== 'pg' && (
        <div className="msf-grid-2">
          {field('Expected Price (₹)', 'price', 'e.g. 4500000', 'number')}
          {field('Price per sq.ft (₹)', 'pricePerSqft', 'e.g. 3750', 'number')}
        </div>
      )}
    </div>
  );
}
