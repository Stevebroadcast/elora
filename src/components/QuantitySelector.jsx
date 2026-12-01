import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ value, onChange, min = 1, max = 10, label = 'Quantity', size = 'md' }) {
  const h = size === 'sm' ? 'h-9' : 'h-12';
  const w = size === 'sm' ? 'w-9' : 'w-12';
  return (
    <div className={`inline-flex items-center border border-line ${h}`} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className={`flex ${h} ${w} items-center justify-center transition-colors hover:bg-cream disabled:opacity-30 disabled:hover:bg-transparent`}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <Minus size={13} strokeWidth={1.5} />
      </button>
      <span className="min-w-8 text-center text-sm tabular-nums" aria-live="polite" aria-atomic="true">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        className={`flex ${h} ${w} items-center justify-center transition-colors hover:bg-cream disabled:opacity-30 disabled:hover:bg-transparent`}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus size={13} strokeWidth={1.5} />
      </button>
    </div>
  );
}
