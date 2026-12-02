import { Link, useLocation } from 'react-router-dom';
import { Home, Package, ShoppingCart, User } from 'lucide-react';

export default function MobileBottomNav({ cartCount }) {
  const { pathname } = useLocation();

  return (
    <nav className="mobile-bottom-nav no-print" aria-label="Mobile Navigation">
      <Link
        to="/"
        className={`mobile-nav-tab ${pathname === '/' ? 'active' : ''}`}
      >
        <Home size={20} strokeWidth={pathname === '/' ? 2.4 : 1.9} />
        <span>Home</span>
      </Link>

      <Link
        to="/orders"
        className={`mobile-nav-tab ${pathname === '/orders' ? 'active' : ''}`}
      >
        <Package size={20} strokeWidth={pathname === '/orders' ? 2.4 : 1.9} />
        <span>Orders</span>
      </Link>

      <Link
        to="/cart"
        className={`mobile-nav-tab ${pathname === '/cart' ? 'active' : ''}`}
      >
        <span className="mobile-nav-icon-wrap">
          <ShoppingCart
            size={20}
            strokeWidth={pathname === '/cart' ? 2.4 : 1.9}
          />
          {cartCount > 0 && (
            <span className="mobile-nav-badge">{cartCount}</span>
          )}
        </span>
        <span>Cart</span>
      </Link>

      <Link
        to="/profile"
        className={`mobile-nav-tab ${pathname === '/profile' ? 'active' : ''}`}
      >
        <User size={20} strokeWidth={pathname === '/profile' ? 2.4 : 1.9} />
        <span>Profile</span>
      </Link>
    </nav>
  );
}
