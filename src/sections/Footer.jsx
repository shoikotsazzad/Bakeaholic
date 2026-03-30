import { Link } from 'react-router-dom';
import { BRAND, NAV_LINKS } from '../constants';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" style={{ background: '#fdf8f3', borderTop: '1px solid #e5e5e5', paddingTop: 64, paddingBottom: 32 }}>
      <div className="bk-container">
        <div className="footer-grid" style={{ marginBottom: 48 }}>
          {/* Brand col */}
          <div className="footer-brand footer-col-center">
            <img
              src={BRAND.logo}
              alt="Bakeaholic"
              style={{ height: 48, width: 'auto', objectFit: 'contain', marginBottom: 12 }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: '#00211a', marginBottom: 4 }}>Bakeaholic</p>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#b32e4e', marginBottom: 16 }}>
              Pastry &amp; Cafe
            </p>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: '#4d2a05', lineHeight: 1.65 }}>
              {BRAND.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', marginBottom: 16 }}>
              Quick Links
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, listStyle: 'none' }}>
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  {link.label === 'Menu' ? (
                    <Link to="/menu" style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: '#4d2a05', textDecoration: 'none' }}>
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: '#4d2a05', textDecoration: 'none' }}>
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', marginBottom: 16 }}>
              Contact Us
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, listStyle: 'none', fontFamily: "'Jost',sans-serif", fontSize: 13, color: '#4d2a05' }}>
              <li style={{ lineHeight: 1.6 }}>{BRAND.address}</li>
              <li>
                <a href={`tel:${BRAND.phoneIntl}`} style={{ color: '#00211a', fontWeight: 600, textDecoration: 'none' }}>
                  {BRAND.phone}
                </a>
              </li>
              <li style={{ color: '#b32e4e', fontWeight: 600 }}>{BRAND.hours}</li>
            </ul>
          </div>

          {/* Social / Have a Question */}
          <div className="footer-col-center">
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', marginBottom: 16 }}>
              Have a Question?
            </p>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: '#4d2a05', lineHeight: 1.65, marginBottom: 20 }}>
              Consumer Care hours are Monday–Friday, 9am–5pm.
            </p>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00211a', marginBottom: 12 }}>
              Contact Us
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noreferrer"
                className="footer-social-icon"
                style={{ width: 36, height: 36, borderRadius: '50%', background: '#00211a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                aria-label="Facebook"
              >
                <svg style={{ width: 16, height: 16, fill: '#fff' }} viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href={`tel:${BRAND.phoneIntl}`}
                className="footer-social-icon"
                style={{ width: 36, height: 36, borderRadius: '50%', background: '#00211a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                aria-label="Call us"
              >
                <svg style={{ width: 16, height: 16, fill: '#fff' }} viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.5 11.5 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.5 11.5 0 00.57 3.6 1 1 0 01-.24 1.01l-2.21 2.18z" />
                </svg>
              </a>
              <a
                href="https://maps.google.com/?q=Bakeaholic+Pastry+Cafe+Madaripur"
                target="_blank"
                rel="noreferrer"
                className="footer-social-icon"
                style={{ width: 36, height: 36, borderRadius: '50%', background: '#00211a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                aria-label="Google Maps"
              >
                <svg style={{ width: 16, height: 16, fill: '#fff' }} viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, color: 'rgba(77,42,5,0.6)', textAlign: 'center' }}>
            © {year} Bakeaholic Pastry &amp; Cafe. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 16, fontFamily: "'Jost',sans-serif", fontSize: 11, color: 'rgba(77,42,5,0.6)' }}>
            <a href="#" style={{ textDecoration: 'none', color: 'inherit' }}>Privacy Policy</a>
            <a href="#" style={{ textDecoration: 'none', color: 'inherit' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
