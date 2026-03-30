const ReviewCard = ({ name, rating, text, badge }) => (
  <div className="review-card" style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 4, padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} style={{ width: 16, height: 16, fill: i < rating ? '#f5a623' : '#ddd' }} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 15, color: '#00211a', lineHeight: 1.65, fontStyle: 'italic', flexGrow: 1 }}>
      &ldquo;{text}&rdquo;
    </p>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto' }}>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#c4dad1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Jost',sans-serif", fontWeight: 700, fontSize: 14, color: '#00211a', flexShrink: 0 }}>
        {name.charAt(0)}
      </div>
      <div>
        <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 600, color: '#00211a' }}>{name}</p>
        {badge && <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, color: '#b32e4e', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{badge}</p>}
      </div>
    </div>
  </div>
);

export default ReviewCard;
