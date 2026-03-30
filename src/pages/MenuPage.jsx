import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';
import { MENU_ITEMS } from '../constants';

const ALL_CATEGORIES = [
  'All', 'Waffle', 'Jar Cake', 'Slice Pastry', 'Desserts', 'Pastry Cake',
  'Coffee', 'Cold Coffee', 'Tea', 'Milkshake', 'Smoothie', 'Mocktail', 'Juice', 'Ice Cream',
];

const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Name A–Z', value: 'az' },
];

const CAT_COLORS = {
  Waffle: 'f9e8e8/b32e4e', 'Jar Cake': 'fde8d0/7a3b00', 'Slice Pastry': 'f9e8e8/b32e4e',
  Desserts: 'fdf8f3/4d2a05', 'Pastry Cake': 'c4dad1/00211a', Coffee: '3d1c02/fdf8f3',
  'Cold Coffee': '00211a/fdf8f3', Tea: 'd0f0e8/00211a', Milkshake: 'ffe4f0/b32e4e',
  Smoothie: 'd8f5e8/00511a', Mocktail: 'd0e8fd/003a7a', Juice: 'fff3c4/7a5a00',
  'Ice Cream': 'f0f0ff/3a006f',
};

const inputStyle = {
  width: '100%', border: '1px solid rgba(0,33,26,0.2)', borderRadius: 2, height: 44,
  paddingLeft: 40, paddingRight: 16, fontSize: 14, fontFamily: "'Jost',sans-serif",
  color: '#00211a', background: '#fff', outline: 'none', boxSizing: 'border-box',
};

const MenuPage = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let items = [...MENU_ITEMS];
    if (activeCategory !== 'All') items = items.filter((p) => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (sort === 'price_asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);
    if (sort === 'az') items.sort((a, b) => a.name.localeCompare(b.name));
    return items;
  }, [search, activeCategory, sort]);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 60, background: '#fdf8f3', minHeight: '100vh' }}>
        {/* Page header */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e5e5e5', padding: '56px 0' }}>
          <div className="bk-container" style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#b32e4e', marginBottom: 12 }}>
              Bakeaholic Pastry &amp; Cafe
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(36px, 6vw, 54px)', fontWeight: 600, color: '#00211a', lineHeight: 1.1, marginBottom: 16 }}>
              Our Full Menu
            </h1>
            <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 16, color: '#4d2a05', maxWidth: 480, margin: '0 auto', lineHeight: 1.65 }}>
              Waffles, jar cakes, pastries, coffee, shakes &amp; more — freshly made every day.
            </p>
          </div>
        </div>

        <div className="bk-container" style={{ paddingTop: 40, paddingBottom: 64 }}>
          {/* Search + Sort */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
            <div style={{ position: 'relative' }}>
              <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, opacity: 0.4 }} fill="none" stroke="#00211a" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search items..."
                style={inputStyle}
              />
            </div>
            <select
              value={sort} onChange={(e) => setSort(e.target.value)}
              style={{ border: '1px solid rgba(0,33,26,0.2)', borderRadius: 2, height: 44, padding: '0 16px', fontSize: 14, fontFamily: "'Jost',sans-serif", color: '#00211a', background: '#fff', outline: 'none', cursor: 'pointer' }}
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* Category tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, overflowX: 'auto', paddingBottom: 8, scrollbarWidth: 'none' }}>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  flexShrink: 0, padding: '8px 16px', fontSize: 10, fontFamily: "'Jost',sans-serif",
                  fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', borderRadius: 2,
                  border: `1px solid ${activeCategory === cat ? '#00211a' : 'rgba(0,33,26,0.2)'}`,
                  background: activeCategory === cat ? '#00211a' : '#fff',
                  color: activeCategory === cat ? '#fff' : '#00211a',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Count */}
          <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, color: 'rgba(77,42,5,0.6)', marginBottom: 24 }}>
            {filtered.length} item{filtered.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            {search ? ` matching "${search}"` : ''}
          </p>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', fontFamily: "'Jost',sans-serif", color: 'rgba(77,42,5,0.4)', fontSize: 16 }}>
              No items found.
            </div>
          ) : (
            <div className="menu-grid">
              {filtered.map((item, i) => (
                <motion.div
                  key={`${item.name}-${i}`}
                  className="menu-item-card"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.03, 0.4), duration: 0.35 }}
                >
                  <div className="menu-img" style={{ height: 190 }}>
                    <img
                      src={item.image} alt={item.name}
                      onError={(e) => {
                        const c = CAT_COLORS[item.category] || 'c4dad1/00211a';
                        e.target.src = `https://placehold.co/220x190/${c}?text=${encodeURIComponent(item.name)}`;
                      }}
                    />
                    {item.tag && (
                      <span style={{ position: 'absolute', top: 8, left: 8, background: '#b32e4e', color: '#fff', fontSize: 8, fontFamily: "'Jost',sans-serif", fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '2px 6px' }}>
                        {item.tag}
                      </span>
                    )}
                    <div className="menu-price">
                      <span style={{ fontFamily: "'Jost',sans-serif", fontSize: 13, fontWeight: 600 }}>৳ {item.price}</span>
                    </div>
                  </div>
                  <p style={{ marginTop: 10, fontFamily: "'Cormorant Garamond',serif", fontSize: 15, fontWeight: 600, color: '#00211a', lineHeight: 1.3 }}>
                    {item.name}
                  </p>
                  <p style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, color: '#b32e4e', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 3 }}>
                    {item.category}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default MenuPage;
