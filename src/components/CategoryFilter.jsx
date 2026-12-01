import { categories } from '../data/products';

/** Accessible tab-like filter row. Scrolls horizontally on small screens. */
export default function CategoryFilter({ value, onChange, counts }) {
  return (
    <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter by category">
      <ul className="flex min-w-max gap-2">
        {categories.map((c) => {
          const active = value === c.id;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onChange(c.id)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.8125rem] tracking-[0.08em] transition-colors duration-300 ${
                  active ? 'border-espresso bg-espresso text-ivory' : 'border-line text-cocoa hover:border-espresso'
                }`}
              >
                {c.label}
                {counts && <span className={`text-[0.6875rem] tabular-nums ${active ? 'text-ivory/60' : 'text-taupe/70'}`}>{counts[c.id] ?? 0}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
