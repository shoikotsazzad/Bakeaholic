import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import FadeIn from '../components/FadeIn';

const Products = () => {
  const scrollRef = useRef(null);
  const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir * 240, behavior: 'smooth' });

  return (
    <section id="menu" style={{ padding: '52px 0', background: '#fff' }}>
      <div className="bk-container">
        <FadeIn>
          <h2 className="h-sec" style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: '#00211a', textAlign: 'center', marginBottom: 10 }}>
            Our Specialties
          </h2>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 15, color: '#4d2a05', textAlign: 'center', lineHeight: 1.65, marginBottom: 20 }}>
            From fluffy waffles to creamy pastry cakes — each bite is made fresh from scratch.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 20 }}>
            <Link to="/menu" style={{ fontFamily: "'Jost',sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', borderBottom: '1px solid #00211a', paddingBottom: 2, textDecoration: 'none' }}>
              View More
            </Link>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => scroll(-1)} aria-label="Previous" style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #ccc', background: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#00211a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = ''; }}>‹</button>
              <button onClick={() => scroll(1)} aria-label="Next" style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #ccc', background: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.2s, background 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#00211a'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = ''; }}>›</button>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div ref={scrollRef} className="bk-card-scroll">
            {PRODUCTS.map((product, i) => (
              <div key={product.name} className="bk-card" style={{ cursor: 'pointer' }}>
                <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 4, border: '1px solid #e5e5e5', background: '#f9f9f9', height: 170 }}>
                  <img src={product.image} alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://placehold.co/220x170/c4dad1/00211a?text=' + encodeURIComponent(product.name); }} />
                  {product.tag && (
                    <span style={{ position: 'absolute', top: 6, left: 6, background: '#b32e4e', color: '#fff', fontSize: 8, fontFamily: "'Jost',sans-serif", fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '2px 6px' }}>
                      {product.tag}
                    </span>
                  )}
                </div>
                <p style={{ marginTop: 8, fontFamily: "'Cormorant Garamond',serif", fontSize: 14, fontWeight: 600, color: '#00211a', lineHeight: 1.3 }}>
                  {product.name}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Products;
