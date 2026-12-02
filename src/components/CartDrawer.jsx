import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { WHOLESALE_PRODUCTS, formatInr } from '../data/customerData';

export default function CartDrawer({
  open,
  cart,
  editingOrderId,
  onClose,
  onSetQty,
  onClearCart,
  onPlaceOrder,
}) {
  if (!open) return null;

  const items = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([name, qty]) => {
      const product = WHOLESALE_PRODUCTS.find((p) => p.name === name);
      const price = product?.price || 0;
      const mrp = product?.mrp || price;
      return {
        name,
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

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Top Accent */}
        <div style={{ height: 4, background: '#fbbf24', flexShrink: 0 }} />

        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: '#fef9c3',
              border: '1px solid #fde047',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <img
              src="/images/nav_products.png"
              alt="Cart"
              style={{ width: 24, height: 24, objectFit: 'contain' }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 900, letterSpacing: -0.3 }}>
              {editingOrderId ? `Edit ${editingOrderId}` : 'Wholesale Cart'}
            </div>
            <div style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>
              {items.length} {items.length === 1 ? 'product' : 'products'} ·{' '}
              {totalCount} {totalCount === 1 ? 'pack' : 'packs'}
            </div>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#dc2626',
                borderRadius: 9,
                padding: '6px 10px',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Trash2 size={13} />
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: '1px solid #e2e8f0',
              background: '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Wholesale Savings Banner */}
        {totalSavings > 0 && (
          <div
            style={{
              padding: '9px 20px',
              background: '#ecfdf5',
              borderBottom: '1px solid #a7f3d0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12,
              fontWeight: 700,
              color: '#15803d',
            }}
          >
            <span>Wholesale Trade Savings</span>
            <span>You save {formatInr(totalSavings)}</span>
          </div>
        )}

        {/* Compact Cart Item List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '14px 18px',
            background: '#f8fafc',
          }}
        >
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '72px 20px' }}>
              <ShoppingBag
                size={44}
                color="#94a3b8"
                style={{ margin: '0 auto 12px' }}
              />
              <div style={{ fontSize: 16, fontWeight: 800 }}>
                Your cart is empty
              </div>
              <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                Add wholesale packs from the catalog to build an order.
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.name}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 10,
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 11,
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="/images/nav_products.png"
                    alt=""
                    style={{ width: 30, height: 30, objectFit: 'contain' }}
                  />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: 11.5,
                          color: '#64748b',
                          marginTop: 2,
                        }}
                      >
                        {item.unit} · {formatInr(item.price)} / pack
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 900 }}>
                        {formatInr(item.total)}
                      </div>
                      {item.mrpTotal > item.total && (
                        <div
                          style={{
                            fontSize: 11,
                            color: '#94a3b8',
                            textDecoration: 'line-through',
                          }}
                        >
                          {formatInr(item.mrpTotal)}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Compact Inline Stepper + Remove */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: 10,
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        border: '1px solid #e2e8f0',
                        borderRadius: 9,
                        padding: 2,
                        background: '#f8fafc',
                        gap: 6,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => onSetQty(item.name, item.qty - 1)}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 7,
                          border: 'none',
                          background: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                        aria-label="Decrease"
                      >
                        <Minus size={13} />
                      </button>
                      <span
                        style={{
                          minWidth: 22,
                          textAlign: 'center',
                          fontSize: 13,
                          fontWeight: 800,
                        }}
                      >
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSetQty(item.name, item.qty + 1)}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 7,
                          border: '1px solid #09090b',
                          background: '#fbbf24',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                        aria-label="Increase"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSetQty(item.name, 0)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#dc2626',
                        fontSize: 11.5,
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={13} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Checkout Footer */}
        {items.length > 0 && (
          <div
            style={{
              padding: '16px 20px 20px',
              borderTop: '1px solid #e2e8f0',
              background: '#ffffff',
            }}
          >
            <div
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: 14,
                padding: 12,
                marginBottom: 14,
                fontSize: 12.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b' }}>Subtotal (Taxable)</span>
                <span style={{ fontWeight: 700 }}>
                  {formatInr(subtotal, true)}
                </span>
              </div>
              {totalSavings > 0 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: '#15803d',
                  }}
                >
                  <span>Trade Savings</span>
                  <span style={{ fontWeight: 700 }}>
                    -{formatInr(totalSavings)}
                  </span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b' }}>CGST (9%) + SGST (9%)</span>
                <span style={{ fontWeight: 700 }}>
                  {formatInr(cgst + sgst, true)}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: '#fef9c3',
                  border: '1px solid #fde047',
                  borderRadius: 10,
                  padding: '8px 10px',
                  marginTop: 4,
                }}
              >
                <span style={{ fontSize: 13.5, fontWeight: 800 }}>
                  Total Net Payable
                </span>
                <span style={{ fontSize: 16, fontWeight: 900 }}>
                  {formatInr(netTotal, true)}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn-yellow-3d"
              onClick={() => onPlaceOrder(totalCount, subtotal)}
            >
              {editingOrderId
                ? `Update Order · ${formatInr(netTotal, true)}`
                : `Place Order · ${formatInr(netTotal, true)}`}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
