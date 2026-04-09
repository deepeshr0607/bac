const AMENITY_LABELS = {
  lift: 'Lift', parking: 'Parking', gym: 'Gym', pool: 'Swimming Pool',
  security: 'Security', power: 'Power Backup', water: 'Water Supply',
  garden: 'Garden', clubhouse: 'Clubhouse', playground: 'Playground',
  cctv: 'CCTV', intercom: 'Intercom',
};

function ReviewRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="msf-review-row">
      <span className="msf-review-label">{label}</span>
      <span className="msf-review-value">{value}</span>
    </div>
  );
}

export default function Step6Review({ data }) {
  const formatPrice = (p) => {
    const n = parseFloat(p);
    if (!n) return p || '—';
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} Lakh`;
    return `₹${n.toLocaleString('en-IN')}`;
  };

  return (
    <div className="msf-step">
      <h2 className="msf-step-title">Review & Submit</h2>
      <p className="msf-step-desc">Please verify all the details before submitting</p>

      <div className="msf-review-card">
        <h3 className="msf-review-section-title">🏠 Basic Details</h3>
        <ReviewRow label="Purpose" value={data.purpose} />
        <ReviewRow label="Category" value={data.category} />
        <ReviewRow label="Property Type" value={data.propertyType} />
      </div>

      <div className="msf-review-card">
        <h3 className="msf-review-section-title">📍 Location</h3>
        <ReviewRow label="City" value={data.city} />
        <ReviewRow label="Locality" value={data.locality} />
        <ReviewRow label="Sub Locality" value={data.subLocality} />
        <ReviewRow label="Apartment" value={data.apartmentName} />
        <ReviewRow label="House No." value={data.houseNumber} />
      </div>

      <div className="msf-review-card">
        <h3 className="msf-review-section-title">📋 Property Profile</h3>
        <ReviewRow label="Carpet Area" value={data.carpetArea ? `${data.carpetArea} sq.ft` : ''} />
        <ReviewRow label="Bedrooms" value={data.bedrooms} />
        <ReviewRow label="Bathrooms" value={data.bathrooms} />
        <ReviewRow label="Balconies" value={data.balconies} />
        <ReviewRow label="Floor" value={data.floorNumber && data.totalFloors ? `${data.floorNumber} of ${data.totalFloors}` : ''} />
        <ReviewRow label="Availability" value={data.availability} />
        <ReviewRow label="Ownership" value={data.ownership} />
        <ReviewRow label="Price" value={formatPrice(data.price)} />
        <ReviewRow label="Price/sq.ft" value={data.pricePerSqft ? `₹${data.pricePerSqft}` : ''} />
      </div>

      <div className="msf-review-card">
        <h3 className="msf-review-section-title">📷 Media</h3>
        <ReviewRow label="Photos" value={`${data.images.length} uploaded`} />
        <ReviewRow label="Videos" value={`${data.videos.length} uploaded`} />
        {data.images.length > 0 && (
          <div className="msf-review-thumbs">
            {data.images.slice(0, 4).map((img, i) => (
              <img key={i} src={img.url} alt={img.name} className="msf-review-thumb" />
            ))}
            {data.images.length > 4 && <span className="msf-review-more">+{data.images.length - 4}</span>}
          </div>
        )}
      </div>

      <div className="msf-review-card">
        <h3 className="msf-review-section-title">✨ Amenities</h3>
        {(data.amenities || []).length > 0 ? (
          <div className="msf-review-amenities">
            {data.amenities.map(a => (
              <span key={a} className="msf-review-amenity-tag">{AMENITY_LABELS[a] || a}</span>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' }}>No amenities selected</p>
        )}
      </div>

      {data.description && (
        <div className="msf-review-card">
          <h3 className="msf-review-section-title">📝 Description</h3>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{data.description}</p>
        </div>
      )}
    </div>
  );
}
