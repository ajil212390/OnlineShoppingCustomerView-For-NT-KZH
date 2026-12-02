import { FileText, Printer, X } from 'lucide-react';
import { computeGstTotals, formatInr } from '../data/customerData';

export default function InvoiceModal({ order, onClose }) {
  if (!order) return null;
  const totals = computeGstTotals(order);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div
          className="no-print"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FileText size={17} color="#09090b" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16.5, fontWeight: 800 }}>Tax Invoice</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>
              {order.id} · {order.dateLabel}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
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

        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 12,
            padding: 16,
            background: '#ffffff',
          }}
        >
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 14,
            }}
          >
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 800 }}>
                Wholesale Distribution
              </div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
                GSTIN: 29AABCU9603R1ZM
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span
                style={{
                  display: 'inline-block',
                  background: '#fbbf24',
                  padding: '3px 8px',
                  borderRadius: 6,
                  fontSize: 10,
                  fontWeight: 800,
                }}
              >
                TAX INVOICE
              </span>
              <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>
                {order.id}
              </div>
            </div>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              marginBottom: 14,
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 800,
                color: '#64748b',
                letterSpacing: 0.5,
              }}
            >
              BILL TO
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 3 }}>
              {order.customer}
            </div>
            {order.phone && (
              <div style={{ fontSize: 11.5, color: '#64748b' }}>
                {order.phone}
              </div>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 44px 72px 76px',
              padding: '8px 10px',
              borderRadius: 8,
              background: '#09090b',
              color: '#ffffff',
              fontSize: 10,
              fontWeight: 700,
              marginBottom: 6,
            }}
          >
            <span>PRODUCT</span>
            <span style={{ textAlign: 'center' }}>QTY</span>
            <span style={{ textAlign: 'right' }}>RATE</span>
            <span style={{ textAlign: 'right' }}>AMOUNT</span>
          </div>

          {(order.lineItems || []).map((item, idx) => {
            const qty = item.qty || 1;
            const rate = qty > 0 ? item.total / qty : item.total;
            return (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 44px 72px 76px',
                  padding: '7px 10px',
                  fontSize: 12,
                  borderBottom: '1px solid #f1f5f9',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontWeight: 600 }}>{item.name}</span>
                <span style={{ textAlign: 'center', color: '#64748b' }}>
                  ×{qty}
                </span>
                <span style={{ textAlign: 'right', color: '#64748b' }}>
                  {formatInr(rate)}
                </span>
                <span style={{ textAlign: 'right', fontWeight: 700 }}>
                  {formatInr(item.total)}
                </span>
              </div>
            );
          })}

          <div
            style={{
              padding: 12,
              borderRadius: 10,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              fontSize: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              margin: '12px 0 10px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Subtotal (Taxable)</span>
              <span style={{ fontWeight: 600 }}>
                {formatInr(totals.subtotal, true)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>CGST (9%)</span>
              <span style={{ fontWeight: 600 }}>
                {formatInr(totals.cgst, true)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>SGST (9%)</span>
              <span style={{ fontWeight: 600 }}>
                {formatInr(totals.sgst, true)}
              </span>
            </div>
            <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700 }}>Total GST (18%)</span>
              <span style={{ fontWeight: 800 }}>
                {formatInr(totals.totalGst, true)}
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              background: '#fef9c3',
              border: '1px solid #fde047',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 800 }}>
              Total Net Amount
            </span>
            <span style={{ fontSize: 16.5, fontWeight: 900 }}>
              {formatInr(totals.netTotal, true)}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="primary-yellow-btn no-print"
          style={{ marginTop: 14 }}
          onClick={() => window.print()}
        >
          <Printer size={17} />
          Print / Save PDF
        </button>
      </div>
    </div>
  );
}
