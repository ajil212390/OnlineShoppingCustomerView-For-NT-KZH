import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Edit3,
  Package,
  Trash2,
} from 'lucide-react';
import ProductVisual from '../components/ProductVisual';
import { WHOLESALE_PRODUCTS, formatInr } from '../data/customerData';

export default function OrderDetailPage({
  orders,
  onEditOrder,
  onDeleteOrder,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="container">
        <div className="panel" style={{ textAlign: 'center', padding: 56 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>
            Order not found
          </h2>
          <Link to="/orders" className="btn-primary-yellow">
            Back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = order.status !== 'Pending';
  const lineItems = order.lineItems || [];

  return (
    <div className="container">
      {/* Top Breadcrumb + Back + Continue Shopping */}
      <div
        className="detail-breadcrumb-row"
        style={{ justifyContent: 'space-between' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => navigate('/orders')}
            className="detail-back-btn"
          >
            <ArrowLeft size={15} />
            <span>Back to Orders</span>
          </button>

          <div className="detail-breadcrumb-text">
            <Link to="/orders">My Orders</Link> <span>/</span>{' '}
            <strong>{order.id}</strong>
          </div>
        </div>

        <Link to="/" className="btn-continue-pill">
          Continue Shopping
        </Link>
      </div>

      {/* 2-Column Cart-Style Layout: Products on Left, Order Summary on Right */}
      <div className="two-col-cart">
        {/* Left: Products in this Order */}
        <div>
          <div className="catalog-heading-row">
            <h2 className="catalog-heading">
              Order Products <span>/</span>{' '}
              <span className="catalog-heading-sub">
                {lineItems.length} {lineItems.length === 1 ? 'item' : 'items'}
              </span>
            </h2>
          </div>

          <div className="cart-product-grid">
            {lineItems.map((item, idx) => {
              const prod = WHOLESALE_PRODUCTS.find(
                (p) => p.name === item.name,
              );
              const qty = item.qty || 1;
              const unitPrice =
                prod?.price || (qty > 0 ? item.total / qty : item.total);
              const category = prod?.category || 'Plastic Products';
              const sku = prod?.sku || 'ITEM';
              const unit = prod?.unit || 'Pack';

              return (
                <div key={idx} className="ecom-card">
                  <div
                    className="ecom-card-media"
                    onClick={() => prod && navigate(`/product/${prod.id}`)}
                    style={{ cursor: prod ? 'pointer' : 'default' }}
                  >
                    <ProductVisual category={category} name={item.name} fill />
                  </div>

                  <div className="ecom-card-body">
                    <div className="ecom-cat-line">
                      <span>{category}</span>
                      <span>{sku}</span>
                    </div>

                    <div
                      className="ecom-title"
                      onClick={() => prod && navigate(`/product/${prod.id}`)}
                      style={{ cursor: prod ? 'pointer' : 'default' }}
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
                          {formatInr(unitPrice)} / {unit}
                        </span>
                      </div>

                      <span
                        style={{
                          height: 30,
                          padding: '0 12px',
                          borderRadius: 999,
                          background: '#fbbf24',
                          border: '1px solid #f59e0b',
                          color: '#09090b',
                          fontSize: 12,
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        Qty: {qty}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Order Summary Card (just like Cart screen) */}
        <div className="panel" style={{ position: 'sticky', top: 88 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              paddingBottom: 12,
              borderBottom: '1px solid #e2e8f0',
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: '#09090b',
              }}
            >
              {order.id}
            </span>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 800,
                background: isCompleted ? '#ecfdf5' : '#fef9c3',
                color: isCompleted ? '#15803d' : '#09090b',
                border: `1px solid ${isCompleted ? '#bbf7d0' : '#fde047'}`,
              }}
            >
              {isCompleted ? <CheckCircle2 size={12} /> : <Clock size={12} />}
              <span>{order.status}</span>
            </span>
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
              <span style={{ color: '#64748b' }}>Order Placed</span>
              <span style={{ fontWeight: 700 }}>{order.dateLabel}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Products</span>
              <span style={{ fontWeight: 700 }}>
                {lineItems.length} items ({order.itemCount} packs)
              </span>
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
              <span style={{ fontWeight: 800 }}>Order Total</span>
              <span style={{ fontWeight: 900 }}>
                {formatInr(order.amount)}
              </span>
            </div>
          </div>

          {/* Node-and-Bar Order Progress Tracker */}
          <div className="mini-tracker">
            <div className="mini-tracker-rail">
              <div
                className={`mini-tracker-fill ${isCompleted ? 'completed' : ''}`}
                style={{ width: isCompleted ? '100%' : '50%' }}
              />
            </div>

            <div className={`mini-tracker-step ${isCompleted ? 'completed' : 'active'}`}>
              <div className="mini-tracker-circle">
                <Package size={15} strokeWidth={2.2} />
              </div>
              <span className="mini-tracker-label">Ordered</span>
              <span className="mini-tracker-date">{order.dateLabel}</span>
            </div>

            <div className={`mini-tracker-step ${isCompleted ? 'completed' : 'active'}`}>
              <div className="mini-tracker-circle">
                <Clock size={15} strokeWidth={2.2} />
              </div>
              <span className="mini-tracker-label">Pending</span>
              <span className="mini-tracker-date">
                {isCompleted ? order.dateLabel : 'In progress'}
              </span>
            </div>

            <div className={`mini-tracker-step ${isCompleted ? 'completed' : ''}`}>
              <div className="mini-tracker-circle">
                <CheckCircle2 size={15} strokeWidth={2.2} />
              </div>
              <span className="mini-tracker-label">Completed</span>
              <span className="mini-tracker-date">
                {isCompleted ? order.dateLabel : '—'}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginTop: 16,
            }}
          >
            <button
              type="button"
              className="btn-primary-yellow"
              style={{ flex: 1, padding: '11px 16px' }}
              onClick={() => {
                onEditOrder(order);
                navigate('/cart');
              }}
            >
              <Edit3 size={15} />
              <span>Edit Order</span>
            </button>

            <button
              type="button"
              className="order-btn-trash"
              style={{
                width: 42,
                height: 42,
                border: '1px solid #e2e8f0',
                borderRadius: 10,
              }}
              onClick={() => {
                onDeleteOrder(order);
                navigate('/orders');
              }}
              aria-label={`Delete ${order.id}`}
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
