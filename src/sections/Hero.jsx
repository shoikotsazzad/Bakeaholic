import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { BRAND } from '../constants';

const StarIcon = () => (
  <svg style={{ width: 14, height: 14, color: '#f5a623', fill: '#f5a623' }} viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const ease = [0.22, 1, 0.36, 1];

const Hero = () => (
  <section style={{ background: '#fdf8f3', paddingTop: 60, overflow: 'hidden' }}>

    {/* ── MOBILE: text block ── */}
    <motion.div
      className="hero-mobile-text bk-container"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease }}
      style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '36px 20px 44px', gap: 16 }}
    >
      <span style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#b32e4e' }}>
        {BRAND.tagline}
      </span>
      <h1 className="h-hero" style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: '#00211a' }}>
        Baked with <em style={{ color: '#b32e4e', fontStyle: 'normal' }}>Love,</em><br />Served with Joy
      </h1>
      <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 14, color: '#4d2a05', lineHeight: 1.65, maxWidth: 320 }}>
        Fresh pastry cakes, waffles &amp; coffee. At Watch Tower, Lakeview Road, Madaripur.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/menu"><Button variant="primary">View Our Menu</Button></Link>
        <a href="#contact"><Button variant="secondary">Find Us</Button></a>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
        <div style={{ display: 'flex' }}>{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} />)}</div>
        <span style={{ fontFamily: "'Jost',sans-serif", fontSize: 12, fontWeight: 600, color: '#00211a' }}>
          {BRAND.rating} on Google · {BRAND.reviewCount} reviews
        </span>
      </div>
    </motion.div>

    {/* ── DESKTOP: two-column layout ── */}
    <div className="hero-desktop bk-container" style={{ gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', minHeight: 'calc(100vh - 60px)', padding: '60px 64px' }}>
      {/* Left */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, ease }}
        style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative', zIndex: 1 }}
      >
        <div style={{ position: 'absolute', left: -120, top: '50%', transform: 'translateY(-50%)', width: 500, height: 500, background: '#c4dad1', borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%', opacity: 0.2, zIndex: -1 }} />
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease }}
          style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#b32e4e' }}
        >
          {BRAND.tagline}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease }}
          style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 64, lineHeight: 1.05, color: '#00211a' }}
        >
          Baked with<br /><em style={{ color: '#b32e4e', fontStyle: 'normal' }}>Love,</em><br />Served with Joy
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease }}
          style={{ fontFamily: "'Jost',sans-serif", fontSize: 17, color: '#4d2a05', lineHeight: 1.7, maxWidth: 400 }}
        >
          {BRAND.description} Located at Watch Tower, Lakeview Road, Madaripur.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36, ease }}
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
        >
          <Link to="/menu"><Button variant="primary">View Our Menu</Button></Link>
          <a href="#contact"><Button variant="secondary">Find Us</Button></a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5, ease }}
          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <div style={{ display: 'flex' }}>{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} />)}</div>
          <span style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 600, color: '#00211a' }}>
            {BRAND.rating} on Google · {BRAND.reviewCount} reviews
          </span>
        </motion.div>
      </motion.div>
      {/* Right */}
      <motion.div
        initial={{ opacity: 0, x: 40, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease }}
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
      >
        <div style={{ position: 'absolute', width: 380, height: 380, borderRadius: '50%', background: '#bae8d4', opacity: 0.45 }} />
        <img src={BRAND.heroImage} alt="Bakeaholic cafe"
          style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 440, borderRadius: 24, objectFit: 'cover', aspectRatio: '4/5', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
          onError={(e) => { e.target.src = 'https://placehold.co/440x550/c4dad1/00211a?text=Bakeaholic'; }} />
      </motion.div>
    </div>
  </section>
);

export default Hero;
