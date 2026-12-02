import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import { getProductImage } from './ProductVisual';
import { WHOLESALE_PRODUCTS, formatInr } from '../data/customerData';

export default function SiteHeader({ query, onQueryChange, cartCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchChange = (val) => {
    onQueryChange(val);
    setSearchOpen(true);
  };

  const q = query.trim().toLowerCase();
  const matchingProducts = q
    ? WHOLESALE_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q),
      ).slice(0, 6)
    : [];

  const popularProducts = [
    WHOLESALE_PRODUCTS[0],
    WHOLESALE_PRODUCTS[3],
    WHOLESALE_PRODUCTS[6],
    WHOLESALE_PRODUCTS[9],
    WHOLESALE_PRODUCTS[12],
    WHOLESALE_PRODUCTS[1],
  ].filter(Boolean);

  return (
    <header className="main-header no-print">
      <div className="header-row">
        <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
          <div>
            <div className="brand-name">ToDo Pro</div>
            <div className="brand-tag">Wholesale Mart</div>
          </div>
        </Link>

        <div className="search-container" ref={searchBoxRef}>
          <div className="search-wrap">
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder="Search plastic, steel, tarpaulins, LED bulbs..."
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setSearchOpen(false);
                if (e.key === 'Enter') {
                  setSearchOpen(false);
                  if (location.pathname !== '/') navigate('/');
                }
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: '#64748b',
                  display: 'flex',
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>

          {searchOpen && (
            <div className="search-popover">
              <div className="search-popover-title">
                {q ? `Matching Products (${matchingProducts.length})` : 'Popular Searches'}
              </div>

              {q && matchingProducts.length === 0 ? (
                <div style={{ padding: '18px 8px', fontSize: 13, color: '#64748b', textAlign: 'center' }}>
                  No products found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                <div className="search-popover-grid">
                  {(q ? matchingProducts : popularProducts).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="search-popover-item"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(`/product/${item.id}`);
                      }}
                    >
                      <div className="search-popover-thumb">
                        <img
                          src={getProductImage(item.category, item.name)}
                          alt={item.name}
                        />
                      </div>
                      <div style={{ minWidth: 0, textAlign: 'left' }}>
                        <div className="search-popover-name">{item.name}</div>
                        <div className="search-popover-price">
                          {formatInr(item.price)}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav className={`nav-actions ${mobileOpen ? 'mobile-open' : ''}`}>
          <Link
            to="/"
            className={`nav-item-link ${
              location.pathname === '/' ? 'active' : ''
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Home</span>
          </Link>
          <Link
            to="/orders"
            className={`nav-item-link ${
              location.pathname === '/orders' ? 'active' : ''
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Orders</span>
          </Link>
          <Link
            to="/profile"
            className={`nav-item-link ${
              location.pathname === '/profile' ? 'active' : ''
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Profile</span>
          </Link>
        </nav>

        <Link
          to="/cart"
          className="cart-btn"
          onClick={() => setMobileOpen(false)}
          aria-label="Cart"
        >
          <ShoppingCart size={17} color="#09090b" strokeWidth={2.2} />
          <span>Cart</span>
          {cartCount > 0 && <span className="cart-count-pill">{cartCount}</span>}
        </Link>
      </div>
    </header>
  );
}
