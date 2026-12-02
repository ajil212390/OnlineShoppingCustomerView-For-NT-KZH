import { Link } from 'react-router-dom';
import { CATEGORIES, CUSTOMER_PROFILE } from '../data/customerData';

export default function SiteFooter({ onSelectCategory }) {
  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ marginBottom: 12 }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#ffffff',
                  letterSpacing: -0.4,
                }}
              >
                ToDo Pro Wholesale
              </span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 300 }}>
              Direct B2B wholesale ordering portal for verified retailers,
              supermarkets, and commercial buyers with automated GST invoicing.
            </p>
          </div>

          <div>
            <div className="footer-heading">Categories</div>
            <ul className="footer-links">
              {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <li key={cat}>
                  <Link
                    to="/"
                    onClick={() => onSelectCategory && onSelectCategory(cat)}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">Customer Account</div>
            <ul className="footer-links">
              <li>
                <Link to="/">Wholesale Catalog</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
              <li>
                <Link to="/orders">My Orders &amp; Invoices</Link>
              </li>
              <li>
                <Link to="/profile">Profile &amp; Outstanding</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Trade Desk</div>
            <ul className="footer-links">
              <li>{CUSTOMER_PROFILE.email}</li>
              <li>{CUSTOMER_PROFILE.phone}</li>
              <li>GSTIN: {CUSTOMER_PROFILE.gstin}</li>
              <li>Mon – Sat · 8:00 AM – 8:00 PM</li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 20,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 12,
          }}
        >
          <span>© 2026 ToDo Pro Wholesale. All rights reserved.</span>
          <span>B2B Trade Portal · GST Compliant Invoicing</span>
        </div>
      </div>
    </footer>
  );
}
