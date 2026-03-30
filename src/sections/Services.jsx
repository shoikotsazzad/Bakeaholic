import FadeIn from '../components/FadeIn';

const SERVICE_CARDS = [
  { label: 'Dine-In & Takeout', desc: 'Visit us at Watch Tower, Lakeview Road. Enjoy fresh bakes on the spot or take them home.', image: '/indoor2.jpg' },
  { label: 'Delivery & Pickup', desc: 'Order online for curbside pickup or local delivery. We bring the sweetness to your door.', image: '/outdoor.jpg' },
  { label: 'Catering & Events', desc: 'Planning a party? Custom orders for every occasion — let us handle the sweets.', image: '/indoor.jpg' },
];

const Services = () => (
  <section style={{ padding: '52px 0', background: '#fff' }}>
    <div className="bk-container">
      <FadeIn>
        <div className="mobile-center" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, gap: 12, flexWrap: 'wrap' }}>
          <h2 className="h-sec" style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: '#00211a' }}>
            Delivery and<br />Pick Up Options
          </h2>
          <a href="#contact" style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', borderBottom: '1px solid #00211a', paddingBottom: 2, textDecoration: 'none', marginTop: 8, flexShrink: 0, transition: 'color 0.2s, border-color 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#b32e4e'; e.currentTarget.style.borderColor = '#b32e4e'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#00211a'; e.currentTarget.style.borderColor = '#00211a'; }}>
            Learn More
          </a>
        </div>
        <p className="mobile-center" style={{ fontFamily: "'Jost',sans-serif", fontSize: 14, color: '#4d2a05', lineHeight: 1.65, marginBottom: 28, maxWidth: 500 }}>
          We make it easy to get your Bakeaholic favorites — wherever you are.
        </p>
      </FadeIn>
      <div className="services-grid">
        {SERVICE_CARDS.map((card, i) => (
          <FadeIn key={card.label} delay={i * 0.1}>
            <div className="services-card-item">
              <div style={{ overflow: 'hidden', borderRadius: 4, height: 200 }}>
                <img src={card.image} alt={card.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.target.parentElement.style.background = '#f0f0f0'; e.target.style.display = 'none'; }} />
              </div>
              <p style={{ marginTop: 12, fontFamily: "'Jost',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a' }}>
                {card.label}
              </p>
              <p style={{ marginTop: 4, fontFamily: "'Jost',sans-serif", fontSize: 13, color: '#4d2a05', lineHeight: 1.55 }}>
                {card.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
