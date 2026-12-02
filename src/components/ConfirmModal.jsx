import { LogOut, Trash2 } from 'lucide-react';

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel,
  isDestructive = false,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ backdropFilter: 'blur(4px)' }}
      onClick={onCancel}
    >
      <div
        className="modal-sheet"
        style={{
          width: 'min(380px, 100%)',
          padding: '26px 24px 22px',
          borderRadius: 18,
          border: '1px solid #e2e8f0',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              margin: '0 auto 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isDestructive ? '#fef2f2' : '#fffbeb',
              border: `1px solid ${isDestructive ? '#fecaca' : '#fde68a'}`,
            }}
          >
            {isDestructive ? (
              <Trash2 size={20} color="#dc2626" />
            ) : (
              <LogOut size={20} color="#09090b" />
            )}
          </div>
          <h3
            style={{
              fontFamily: "'Space Grotesk', 'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: '#09090b',
              marginBottom: 6,
            }}
          >
            {title}
          </h3>
          <p style={{ fontSize: 13.5, color: '#64748b', lineHeight: 1.5 }}>
            {message}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={onCancel}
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
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={{
              flex: 1,
              height: 42,
              borderRadius: 10,
              border: `1px solid ${isDestructive ? '#dc2626' : '#f59e0b'}`,
              background: isDestructive ? '#dc2626' : '#fbbf24',
              color: isDestructive ? '#ffffff' : '#09090b',
              fontSize: 13.5,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
