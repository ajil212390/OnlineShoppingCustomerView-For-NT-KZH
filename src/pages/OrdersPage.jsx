import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Package,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { getProductImage } from '../components/ProductVisual';
import { WHOLESALE_PRODUCTS, formatInr } from '../data/customerData';

export default function OrdersPage({ orders, onEditOrder, onDeleteOrder }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [orderQuery, setOrderQuery] = useState('');
  const navigate = useNavigate();

  const filtered = orders.filter((o) => {
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Pending'
        ? o.status === 'Pending'
        : o.status !== 'Pending');
    const q = orderQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      (o.lineItems || []).some((i) => i.name.toLowerCase().includes(q));
    return matchesStatus && matchesQuery;
  });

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
          <h1
            style={{
              fontFamily: "'Space Grotesk', 'Inter', sans-serif",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: -0.5,
              color: '#09090b',
            }}
          >
            My Orders
          </h1>
          <p style={{ fontSize: 13.5, color: '#64748b', marginTop: 2 }}>
            Click any order card to view its products, or edit/remove pending
            orders.
          </p>
        </div>

        <Link to="/" className="btn-continue-pill">
          Continue Shopping
        </Link>
      </div>

      {/* Filter Pills + Search */}
      <div className="toolbar-row">
        <div className="cat-pills">
          {['All', 'Pending', 'Completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`cat-pill ${statusFilter === tab ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab)}
            >
              <span>{tab === 'All' ? `All Orders (${orders.length})` : tab}</span>
            </button>
          ))}
        </div>

        <div
          className="search-wrap"
          style={{ maxWidth: 320, background: '#ffffff', padding: '8px 14px' }}
        >
          <Search size={15} color="#64748b" />
          <input
            type="text"
            placeholder="Search order ID or product..."
            value={orderQuery}
            onChange={(e) => setOrderQuery(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 56 }}>
          <Package
            size={44}
            color="#94a3b8"
            style={{ margin: '0 auto 12px' }}
          />
          <div style={{ fontSize: 17, fontWeight: 800 }}>No orders found</div>
          <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
            Try changing the filter or place a new order from Home.
          </div>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map((o) => {
            const isCompleted = o.status !== 'Pending';
            const lineItems = o.lineItems || [];
            const extraItems = Math.max(0, lineItems.length - 3);

            return (
              <div
                key={o.id}
                className="ecom-card"
                onClick={() => navigate(`/orders/${o.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="order-tile-media">
                  <span
                    className="order-tile-status"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '3px 9px',
                      borderRadius: 999,
                      fontSize: 10.5,
                      fontWeight: 800,
                      background: isCompleted ? '#ecfdf5' : '#fef9c3',
                      color: isCompleted ? '#15803d' : '#09090b',
                      border: `1px solid ${
                        isCompleted ? '#bbf7d0' : '#fde047'
                      }`,
                    }}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={11} />
                    ) : (
                      <Clock size={11} />
                    )}
                    <span>{o.status}</span>
                  </span>

                  <div className="order-tile-thumbs">
                    {lineItems.slice(0, 3).map((item, idx) => {
                      const prod = WHOLESALE_PRODUCTS.find(
                        (p) => p.name === item.name,
                      );
                      return (
                        <div
                          key={idx}
                          className={`order-tile-thumb${
                            idx === 2 ? ' order-tile-thumb--desktop' : ''
                          }`}
                        >
                          <img
                            src={getProductImage(
                              prod?.category || 'Plastic Products',
                              item.name,
                            )}
                            alt={item.name}
                          />
                        </div>
                      );
                    })}
                    {extraItems > 0 && (
                      <div className="order-tile-more order-tile-more--desktop">
                        +{extraItems}
                      </div>
                    )}
                    {lineItems.length > 2 && (
                      <div className="order-tile-more order-tile-more--mobile">
                        +{lineItems.length - 2}
                      </div>
                    )}
                  </div>
                </div>

                <div className="ecom-card-body">
                  <div className="ecom-cat-line">
                    <span>{o.dateLabel}</span>
                    <span>
                      {lineItems.length}{' '}
                      {lineItems.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="ecom-title" style={{ minHeight: 24, marginBottom: 8 }}>
                    {o.id}
                  </div>

                  <div
                    className="ecom-card-footer order-card-footer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="ecom-price-block">
                      <span className="ecom-price">{formatInr(o.amount)}</span>
                      <span className="ecom-unit">{o.itemCount} packs</span>
                    </div>

                    <div className="order-actions-bar">
                      <button
                        type="button"
                        className="order-btn-yellow"
                        onClick={() => {
                          onEditOrder(o);
                          navigate('/cart');
                        }}
                      >
                        <Edit3 size={13} />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        className="order-btn-trash"
                        onClick={() => onDeleteOrder(o)}
                        aria-label={`Delete ${o.id}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
