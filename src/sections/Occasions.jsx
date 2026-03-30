import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { OCCASIONS } from '../constants';
import FadeIn from '../components/FadeIn';

const Occasions = () => {
  const scrollRef = useRef(null);
  const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir * 260, behavior: 'smooth' });

  return (
    <section style={{ padding: '52px 0', background: 'rgba(196,218,209,0.3)' }}>
      <div className="bk-container">
        <FadeIn>
          <h2 className="h-sec" style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: '#00211a', textAlign: 'center', marginBottom: 6 }}>
            Treats for Any Occasion
          </h2>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 15, color: '#4d2a05', textAlign: 'center', marginBottom: 18 }}>
            We&apos;ve got you covered for every celebration.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 20 }}>
            <Link to="/menu" style={{ fontFamily: "'Jost',sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', borderBottom: '1px solid #00211a', paddingBottom: 2, textDecoration: 'none' }}>
              View More
            </Link>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => scroll(-1)} aria-label="Prev" style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #00211a', background: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s, color 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#00211a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = ''; }}>‹</button>
              <button onClick={() => scroll(1)} aria-label="Next" style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #00211a', background: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s, color 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#00211a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = ''; }}>›</button>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div ref={scrollRef} className="bk-card-scroll">
            {OCCASIONS.map((item) => (
              <div key={item.label} className="bk-card bk-card-occ" style={{ cursor: 'pointer' }}>
                <div style={{ overflow: 'hidden', borderRadius: 4, background: '#e8f5ef', height: 220 }}>
                  <img src={item.image} alt={item.label}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://placehold.co/250x220/c4dad1/00211a?text=' + encodeURIComponent(item.label); }} />
                </div>
                <p style={{ marginTop: 10, fontFamily: "'Cormorant Garamond',serif", fontSize: 15, fontWeight: 600, color: '#00211a' }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Occasions;
