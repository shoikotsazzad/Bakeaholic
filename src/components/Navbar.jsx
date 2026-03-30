import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { NAV_LINKS, BRAND } from '../constants';
import Button from './Button';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? '#fff' : 'rgba(255,255,255,0.95)',
      boxShadow: scrolled ? '0 1px 8px rgba(0,0,0,0.08)' : 'none',
      backdropFilter: 'blur(8px)',
      transition: 'all 0.3s',
    }}>
      <div className="bk-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <img src={BRAND.logo} alt="Bakeaholic" style={{ height: 36, width: 'auto', objectFit: 'contain' }}
            onError={(e) => { e.target.style.display = 'none'; }} />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: 18, color: '#00211a' }}>
              Bakeaholic
            </span>
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: 9, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#b32e4e' }}>
              Pastry &amp; Cafe
            </span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="nav-links">
          {NAV_LINKS.map((link) =>
            link.label === 'Menu' ? (
              <Link key={link.label} to="/menu" style={{ fontFamily: "'Jost',sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', textDecoration: 'none' }}>
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} style={{ fontFamily: "'Jost',sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', textDecoration: 'none' }}>
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="nav-cta">
          <a href={`tel:${BRAND.phone}`} style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 600, color: '#00211a', textDecoration: 'none' }}>
            {BRAND.phone}
          </a>
          <Link to="/menu">
            <Button variant="primary" style={{ padding: '0 20px', height: 38, fontSize: 12 }}>Order Now</Button>
          </Link>
        </div>

        {/* Mobile burger */}
        <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"
          style={{ flexDirection: 'column', gap: 5, padding: 6, background: 'none', border: 'none', cursor: 'pointer' }}>
          <span style={{ display: 'block', height: 2, width: 24, background: '#00211a', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ display: 'block', height: 2, width: 24, background: '#00211a', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: 'block', height: 2, width: 24, background: '#00211a', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ background: '#fff', borderTop: '1px solid #e5e5e5', overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 0 }}>
              {NAV_LINKS.map((link) =>
                link.label === 'Menu' ? (
                  <Link key={link.label} to="/menu" onClick={() => setMenuOpen(false)}
                    style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
                    style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid #f0f0f0' }}>
                    {link.label}
                  </a>
                )
              )}
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link to="/menu" onClick={() => setMenuOpen(false)}>
                  <Button variant="primary" style={{ width: '100%', fontSize: 13, height: 44 }}>Order Now</Button>
                </Link>
                <a href={`tel:${BRAND.phone}`} style={{ textAlign: 'center', fontFamily: "'Jost',sans-serif", fontSize: 14, fontWeight: 600, color: '#00211a', textDecoration: 'none' }}>
                  {BRAND.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
