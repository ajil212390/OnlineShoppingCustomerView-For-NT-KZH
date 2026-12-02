import { Minus, Plus, Trash2 } from 'lucide-react';

export default function QtyControl({ qty, onChange }) {
  if (!qty || qty <= 0) {
    return (
      <button
        type="button"
        className="ecom-add-btn"
        onClick={() => onChange(1)}
      >
        <Plus size={14} strokeWidth={2.5} />
        <span>Add</span>
      </button>
    );
  }

  return (
    <div className="ecom-stepper">
      <button
        type="button"
        className={`ecom-step-btn minus ${qty === 1 ? 'danger' : ''}`}
        onClick={() => onChange(qty - 1)}
        aria-label={qty === 1 ? 'Remove item' : 'Decrease quantity'}
      >
        {qty === 1 ? <Trash2 size={13} /> : <Minus size={13} strokeWidth={2.5} />}
      </button>
      <input
        type="text"
        inputMode="numeric"
        className="ecom-step-input"
        value={qty}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, '');
          if (digits === '') return;
          const num = parseInt(digits, 10);
          if (!Number.isNaN(num) && num >= 0) onChange(num);
        }}
        aria-label="Quantity"
      />
      <button
        type="button"
        className="ecom-step-btn plus"
        onClick={() => onChange(qty + 1)}
        aria-label="Increase quantity"
      >
        <Plus size={13} strokeWidth={2.5} />
      </button>
    </div>
  );
}
