import { formatInr } from '../data/customerData';

export default function OrderSuccessModal({
  orderInfo,
  onViewOrder,
  onContinueShopping,
}) {
  if (!orderInfo) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ backdropFilter: 'blur(5px)' }}
      onClick={onContinueShopping}
    >
      <div
        className="modal-sheet order-success-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated Checkmark with Sparkle Dots */}
        <div className="success-check-wrap">
          <div className="success-check-ring" />
          <span className="sparkle s1" />
          <span className="sparkle s2" />
          <span className="sparkle s3" />
          <span className="sparkle s4" />
          <div className="success-check-circle">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path className="check-draw-path" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div className="order-success-eyebrow">
            {orderInfo.isUpdate ? 'Order Updated' : 'Order Confirmed'}
          </div>
          <h3 className="order-success-title">
            {orderInfo.isUpdate
              ? 'Your order has been updated'
              : 'Thank you for your order!'}
          </h3>
        </div>

        {/* Clean Receipt Strip */}
        <div className="success-receipt-strip">
          <div>
            <div className="receipt-k">Order ID</div>
            <div className="receipt-v">{orderInfo.id}</div>
          </div>
          <div>
            <div className="receipt-k">Quantity</div>
            <div className="receipt-v">
              {orderInfo.itemCount}{' '}
              {orderInfo.itemCount === 1 ? 'pack' : 'packs'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="receipt-k">Total</div>
            <div className="receipt-v">{formatInr(orderInfo.amount)}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={onContinueShopping}
            style={{
              flex: 1,
              height: 42,
              borderRadius: 10,
              border: '1px solid #e2e8f0',
              background: '#ffffff',
              color: '#09090b',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Continue Shopping
          </button>
          <button
            type="button"
            onClick={onViewOrder}
            className="btn-primary-yellow"
            style={{ flex: 1, height: 42, padding: '0 14px' }}
          >
            View Order
          </button>
        </div>
      </div>
    </div>
  );
}
