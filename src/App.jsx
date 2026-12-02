import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import ConfirmModal from './components/ConfirmModal';
import InvoiceModal from './components/InvoiceModal';
import MobileBottomNav from './components/MobileBottomNav';
import OrderSuccessModal from './components/OrderSuccessModal';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import {
  CUSTOMER_PROFILE,
  INITIAL_ORDERS,
  WHOLESALE_PRODUCTS,
} from './data/customerData';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import LoginPage from './pages/LoginPage';
import OrderDetailPage from './pages/OrderDetailPage';
import OrdersPage from './pages/OrdersPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProfilePage from './pages/ProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function OrderSuccessHandler({ placedOrderInfo, onClose }) {
  const navigate = useNavigate();
  return (
    <OrderSuccessModal
      orderInfo={placedOrderInfo}
      onContinueShopping={() => {
        onClose();
        navigate('/');
      }}
      onViewOrder={() => {
        const id = placedOrderInfo?.id;
        onClose();
        navigate(id ? `/orders/${id}` : '/orders');
      }}
    />
  );
}

export default function App() {
  const [authMode, setAuthMode] = useState('none');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState({});
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [placedOrderInfo, setPlacedOrderInfo] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleSetQty = (name, nextQty) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[name];
      } else {
        updated[name] = nextQty;
      }
      return updated;
    });
  };

  const totalCartCount = Object.values(cart).reduce((s, q) => s + q, 0);
  const totalCartAmount = Object.entries(cart).reduce((s, [name, qty]) => {
    const prod = WHOLESALE_PRODUCTS.find((p) => p.name === name);
    return s + (prod?.price || 0) * qty;
  }, 0);

  const handlePlaceOrder = (totalCount, totalAmount) => {
    const lineItems = Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([name, qty]) => {
        const prod = WHOLESALE_PRODUCTS.find((p) => p.name === name);
        return {
          name,
          qty,
          total: (prod?.price || 0) * qty,
        };
      });

    if (lineItems.length === 0) return;

    const todayLabel = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    if (editingOrderId) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === editingOrderId
            ? {
                ...o,
                lineItems,
                itemCount: totalCount,
                amount: totalAmount,
              }
            : o,
        ),
      );
      setPlacedOrderInfo({
        id: editingOrderId,
        itemCount: totalCount,
        amount: totalAmount,
        isUpdate: true,
      });
      setEditingOrderId(null);
    } else {
      const newOrder = {
        id: `ORD-${Math.floor(1051 + Math.random() * 900)}`,
        customer: CUSTOMER_PROFILE.name,
        phone: CUSTOMER_PROFILE.phone,
        status: 'Pending',
        dateLabel: todayLabel,
        lineItems,
        itemCount: totalCount,
        amount: totalAmount,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setPlacedOrderInfo({
        id: newOrder.id,
        itemCount: totalCount,
        amount: totalAmount,
        isUpdate: false,
      });
    }

    setCart({});
  };

  const handleStartEditOrder = (order) => {
    const nextCart = {};
    (order.lineItems || []).forEach((item) => {
      if (item.qty > 0) nextCart[item.name] = item.qty;
    });
    setCart(nextCart);
    setEditingOrderId(order.id);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      {authMode === 'none' ? (
        <Routes>
          <Route
            path="/login"
            element={
              <LoginPage
                onLogin={() => {
                  setOrders(INITIAL_ORDERS);
                  setAuthMode('user');
                }}
                onGuestLogin={() => {
                  setOrders([]);
                  setCart({});
                  setEditingOrderId(null);
                  setAuthMode('guest');
                }}
              />
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : (
        <div className="site-wrapper">
          <SiteHeader
            query={query}
            onQueryChange={setQuery}
            cartCount={totalCartCount}
            cartAmount={totalCartAmount}
          />

          <main className="site-main">
            <Routes>
              <Route
                path="/login"
                element={<Navigate to="/" replace />}
              />
              <Route
                path="/"
              element={
                <CatalogPage
                  query={query}
                  category={category}
                  onSelectCategory={setCategory}
                  cart={cart}
                  onSetQty={handleSetQty}
                  editingOrderId={editingOrderId}
                  onCancelEdit={() => {
                    setEditingOrderId(null);
                    setCart({});
                  }}
                />
              }
            />
            <Route
              path="/product/:id"
              element={
                <ProductDetailPage cart={cart} onSetQty={handleSetQty} />
              }
            />
            <Route
              path="/cart"
              element={
                <CartPage
                  cart={cart}
                  editingOrderId={editingOrderId}
                  onSetQty={handleSetQty}
                  onClearCart={() => setCart({})}
                  onCancelEdit={() => {
                    setEditingOrderId(null);
                    setCart({});
                  }}
                  onPlaceOrder={handlePlaceOrder}
                />
              }
            />
            <Route
              path="/orders"
              element={
                <OrdersPage
                  orders={orders}
                  onEditOrder={handleStartEditOrder}
                  onDeleteOrder={setDeleteTarget}
                />
              }
            />
            <Route
              path="/orders/:id"
              element={
                <OrderDetailPage
                  orders={orders}
                  onEditOrder={handleStartEditOrder}
                  onDeleteOrder={setDeleteTarget}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  key={authMode}
                  orders={orders}
                  isGuest={authMode === 'guest'}
                  onLogout={() => setShowLogoutConfirm(true)}
                  onSignIn={() => setAuthMode('none')}
                />
              }
            />
          </Routes>
        </main>

        <SiteFooter onSelectCategory={setCategory} />
        <MobileBottomNav cartCount={totalCartCount} />

        <InvoiceModal
          order={invoiceOrder}
          onClose={() => setInvoiceOrder(null)}
        />

        <ConfirmModal
          open={Boolean(deleteTarget)}
          title={`Delete ${deleteTarget?.id}?`}
          message="Are you sure you want to delete this order? This action cannot be undone."
          confirmLabel="Delete"
          isDestructive
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() => {
            const id = deleteTarget.id;
            setOrders((prev) => prev.filter((o) => o.id !== id));
            setDeleteTarget(null);
            showToast(`${id} deleted`);
          }}
        />

        <ConfirmModal
          open={showLogoutConfirm}
          title="Log Out?"
          message="Are you sure you want to sign out of your trade account?"
          confirmLabel="Log Out"
          onCancel={() => setShowLogoutConfirm(false)}
          onConfirm={() => {
            setShowLogoutConfirm(false);
            setAuthMode('none');
            showToast('Signed out');
          }}
        />

        <OrderSuccessHandler
          placedOrderInfo={placedOrderInfo}
          onClose={() => setPlacedOrderInfo(null)}
        />

        {toast && (
          <div
            style={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              background: '#09090b',
              color: '#ffffff',
              padding: '11px 18px',
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              zIndex: 70,
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            }}
          >
            {toast}
          </div>
        )}
        </div>
      )}
    </BrowserRouter>
  );
}
