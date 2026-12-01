import { Link } from 'react-router-dom';

const base =
  'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-8 py-4 eyebrow transition-colors duration-500 ease-[var(--ease-luxe)] disabled:opacity-40';

const variants = {
  solid: 'bg-espresso text-ivory hover:text-espresso',
  outline: 'border border-espresso text-espresso hover:text-ivory',
  light: 'border border-ivory/80 text-ivory hover:text-espresso',
  ivory: 'bg-ivory text-espresso hover:text-ivory',
};

const fills = {
  solid: 'bg-ivory',
  outline: 'bg-espresso',
  light: 'bg-ivory',
  ivory: 'bg-espresso',
};

/**
 * Refined button: a fill sweeps up from the bottom edge on hover.
 * Renders a router Link when `to` is set, an anchor for `href`, otherwise a button.
 */
export default function Button({ to, href, variant = 'solid', className = '', children, ...rest }) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:translate-y-0 group-disabled:translate-y-full ${fills[variant]}`}
      />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
