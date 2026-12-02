import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import ProductVisual from '../components/ProductVisual';
import QtyControl from '../components/QtyControl';
import { WHOLESALE_PRODUCTS, formatInr } from '../data/customerData';

export default function CartPage({
  cart,
  editingOrderId,
  onSetQty,
  onClearCart,
  onCancelEdit,
  onPlaceOrder,
}) {
  const navigate = useNavigate();

  const items = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([name, qty]) => {
      const product = WHOLESALE_PRODUCTS.find((p) => p.name === name);
      const price = product?.price || 0;
      const mrp = product?.mrp || price;
      return {
        id: product?.id || name,
        name,
        category: product?.category || 'Plastic Products',
        sku: product?.sku || '',
        unit: product?.unit || 'Pack',
        price,
        mrp,
        qty,
        total: price * qty,
        mrpTotal: mrp * qty,
      };
    });

  const totalCount = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const totalMrp = items.reduce((s, i) => s + i.mrpTotal, 0);
  const totalSavings = Math.max(0, totalMrp - subtotal);
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const netTotal = subtotal + cgst + sgst;

  const handleCheckout = () => {
    onPlaceOrder(totalCount, subtotal);
  };

  return (
    <div className="container">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, letterSpacing: -0.5 }}>
            {editingOrderId
              ? `Edit Order (${editingOrderId})`
              : 'Shopping Cart'}
          </h1>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
            {items.length} {items.length === 1 ? 'product' : 'products'} ({totalCount}{' '}
            {totalCount === 1 ? 'pack' : 'packs'}) in your wholesale cart
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/" className="btn-continue-pill">
            Continue Shopping
          </Link>
          {editingOrderId && (
            <button
              type="button"
              onClick={onCancelEdit}
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                borderRadius: 9,
                padding: '8px 14px',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: '64px 24px' }}>
          <ShoppingBag
            size={48}
            color="#94a3b8"
            style={{ margin: '0 auto 14px' }}
          />
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>
            Your wholesale cart is empty
          </h2>
          <p style={{ fontSize: 13.5, color: '#64748b', marginBottom: 20 }}>
            Browse our catalog and add bulk packs to start an order.
          </p>
          <Link
            to="/"
            className="hero-cta-primary"
            style={{ display: 'inline-flex' }}
          >
            Explore Wholesale Catalog
          </Link>
        </div>
      ) : (
        <div className="two-col-cart">
          {/* Left: Cart Product Cards (Home-screen style) */}
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: 13.5, fontWeight: 800, color: '#09090b' }}>
                Cart Items ({totalCount})
              </span>
              <button
                type="button"
                onClick={onClearCart}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#dc2626',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  cursor: 'pointer',
                }}
              >
                <Trash2 size={14} />
                Clear Cart
              </button>
            </div>

            <div className="cart-product-grid">
              {items.map((item) => (
                <div key={item.name} className="ecom-card">
                  <div
                    className="ecom-card-media"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    <ProductVisual
                      category={item.category}
                      name={item.name}
                      fill
                    />
                  </div>

                  <div className="ecom-card-body">
                    <div className="ecom-cat-line">
                      <span>{item.category}</span>
                      <span>{item.sku}</span>
                    </div>

                    <div
                      className="ecom-title"
                      onClick={() => navigate(`/product/${item.id}`)}
                      title={item.name}
                    >
                      {item.name}
                    </div>

                    <div className="ecom-card-footer">
                      <div className="ecom-price-block">
                        <span className="ecom-price">
                          {formatInr(item.total)}
                        </span>
                        <span className="ecom-unit">
                          {formatInr(item.price)} / {item.unit}
                        </span>
                      </div>

                      <QtyControl
                        qty={item.qty}
                        onChange={(next) => onSetQty(item.name, next)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Sticky Price Details */}
          <div className="panel" style={{ position: 'sticky', top: 88 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: '#64748b',
                letterSpacing: 0.6,
                textTransform: 'uppercase',
                paddingBottom: 12,
                borderBottom: '1px solid #e2e8f0',
                marginBottom: 14,
              }}
            >
              Price Details
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                fontSize: 13.5,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#475569' }}>
                  Price ({totalCount} {totalCount === 1 ? 'pack' : 'packs'})
                </span>
                <span style={{ fontWeight: 600 }}>{formatInr(totalMrp)}</span>
              </div>

              {totalSavings > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: '#15803d',
                  }}
                >
                  <span>Wholesale Discount</span>
                  <span style={{ fontWeight: 700 }}>
                    −{formatInr(totalSavings)}
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#475569' }}>Taxable Subtotal</span>
                <span style={{ fontWeight: 700 }}>
                  {formatInr(subtotal, true)}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#475569' }}>CGST (9%) + SGST (9%)</span>
                <span style={{ fontWeight: 700 }}>
                  {formatInr(cgst + sgst, true)}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#475569' }}>Delivery Charges</span>
                <span style={{ color: '#15803d', fontWeight: 700 }}>FREE</span>
              </div>

              <hr
                style={{
                  border: 'none',
                  borderTop: '1px dashed #cbd5e1',
                  margin: '4px 0',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 17,
                }}
              >
                <span style={{ fontWeight: 800 }}>Total Amount</span>
                <span style={{ fontWeight: 900 }}>
                  {formatInr(netTotal, true)}
                </span>
              </div>
            </div>

            {totalSavings > 0 && (
              <div
                style={{
                  marginTop: 14,
                  padding: '9px 12px',
                  borderRadius: 10,
                  background: '#ecfdf5',
                  border: '1px solid #bbf7d0',
                  color: '#15803d',
                  fontSize: 12.5,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                }}
              >
                <CheckCircle2 size={15} />
                <span>
                  You save {formatInr(totalSavings)} on this wholesale order!
                </span>
              </div>
            )}

            <button
              type="button"
              className="primary-yellow-btn"
              style={{ marginTop: 16 }}
              onClick={handleCheckout}
            >
              {editingOrderId ? 'Save & Update Order' : 'Place Wholesale Order'}
            </button>

            <div
              style={{
                marginTop: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontSize: 11.5,
                color: '#64748b',
              }}
            >
              <ShieldCheck size={14} />
              <span>100% Genuine B2B Stock · Instant GST Invoice</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
