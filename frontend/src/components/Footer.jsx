import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--brown-900)', color: 'rgba(255,255,255,0.85)', padding: '4rem 0 2rem', marginTop: '6rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2.2rem' }}>🎂</span>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>Happy Times</div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Cake Shop</div>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
              Crafting sweet memories since 2020. Every cake is baked with love and the finest ingredients.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[['/', 'Home'], ['/menu', 'Our Cakes'], ['/cart', 'Cart'], ['/orders', 'My Orders']].map(([href, label]) => (
                <li key={href}><Link to={href} style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color='var(--rose-400)'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.6)'}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>Our Specialties</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {['Birthday Cakes 🎂', 'Wedding Cakes 💍', 'Custom Cakes ✨', 'Cupcakes 🧁', 'Cheesecakes 🍰'].map(item => (
                <li key={item} style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)' }}>
              <div>📍 123 Baker Street, Mumbai, India</div>
              <div>📞 +91 98765 43210</div>
              <div>✉️ hello@happytimes.in</div>
              <div>🕐 Mon–Sat: 9am – 8pm</div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>© 2025 Happy Times Cake Shop. All rights reserved.</p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>Made with ❤️ and lots of sugar</p>
        </div>
      </div>
    </footer>
  );
}
