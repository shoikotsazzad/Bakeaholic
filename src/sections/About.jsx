import { BRAND } from '../constants';
import FadeIn from '../components/FadeIn';

const About = () => (
  <section id="about" style={{ background: '#f9e8e8', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'repeating-linear-gradient(90deg, rgba(179,46,78,0.07) 0px, rgba(179,46,78,0.07) 6px, transparent 6px, transparent 32px)' }} />
    <div className="bk-container about-grid" style={{ position: 'relative' }}>
      {/* Text */}
      <FadeIn dir="left" style={{ display: 'contents' }}>
        <div className="mobile-center-col" style={{ padding: '52px 0', display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
          <h2 className="h-sec" style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: '#00211a' }}>
            Our Story,<br />Your Sweet Memory
          </h2>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 14, color: '#4d2a05', lineHeight: 1.7, maxWidth: 420 }}>
            Born from a passion for craft baking, Bakeaholic started as a small dream on Lakeview Road,
            Madaripur. We pour heart into every waffle, every pastry, every cup of coffee — so that each
            visit feels like coming home.
          </p>
          <div>
            <a href="#contact">
              <button style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', background: '#b32e4e', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 32px', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(179,46,78,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                Get in Touch
              </button>
            </a>
          </div>
        </div>
      </FadeIn>
      {/* Image */}
      <FadeIn dir="right" delay={0.1} style={{ display: 'contents' }}>
        <div className="about-img">
          <img src={BRAND.aboutImage} alt="Bakeaholic cafe interior"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            onError={(e) => { e.target.src = 'https://placehold.co/600x540/f9e8e8/00211a?text=Bakeaholic'; }} />
        </div>
      </FadeIn>
    </div>
  </section>
);

export default About;
