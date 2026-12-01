import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Info, Lock, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING, EXPRESS_SHIPPING } from '../data/products';
import { formatPrice, isValidEmail } from '../utils/format';
import SmartImage from '../components/SmartImage';
import Button from '../components/Button';
import { EASE, PageTransition } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';

const COUNTRIES = ['France', 'Belgium', 'Germany', 'Italy', 'Netherlands', 'Spain', 'Portugal', 'Tunisia', 'United Kingdom', 'United States'];

const FIELDS = {
  email: { label: 'Email', type: 'email', autoComplete: 'email', validate: (v) => (!v.trim() ? 'Enter your email address.' : !isValidEmail(v) ? 'Enter an email in the format name@example.com.' : '') },
  firstName: { label: 'First name', autoComplete: 'given-name', validate: (v) => (v.trim() ? '' : 'Enter your first name.') },
  lastName: { label: 'Last name', autoComplete: 'family-name', validate: (v) => (v.trim() ? '' : 'Enter your last name.') },
  address: { label: 'Address', autoComplete: 'street-address', validate: (v) => (v.trim().length >= 5 ? '' : 'Enter your street address.') },
  city: { label: 'City', autoComplete: 'address-level2', validate: (v) => (v.trim() ? '' : 'Enter your city.') },
  postalCode: {
    label: 'Postal code',
    autoComplete: 'postal-code',
    validate: (v) => (!v.trim() ? 'Enter your postal code.' : /^[A-Za-z0-9 -]{3,10}$/.test(v.trim()) ? '' : 'Use 3–10 letters or numbers.'),
  },
  phone: {
    label: 'Phone (optional)',
    type: 'tel',
    autoComplete: 'tel',
    hint: 'Only used for delivery questions.',
    validate: (v) => (!v.trim() || /^[+\d][\d\s().-]{6,}$/.test(v.trim()) ? '' : 'Enter a valid phone number, or leave it blank.'),
  },
};

const initialValues = { email: '', firstName: '', lastName: '', address: '', city: '', postalCode: '', phone: '', country: 'France' };

function Field({ name, value, error, onChange, onBlur, className = '' }) {
  const f = FIELDS[name];
  const errId = `${name}-error`;
  return (
    <div className={className}>
      <label htmlFor={name} className="eyebrow text-[0.625rem] text-taupe">
        {f.label}
      </label>
      <input
        id={name}
        name={name}
        type={f.type ?? 'text'}
        autoComplete={f.autoComplete}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errId : f.hint ? `${name}-hint` : undefined}
        className="field"
      />
      {error ? (
        <p id={errId} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : f.hint ? (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-taupe">
          {f.hint}
        </p>
      ) : null}
    </div>
  );
}

function Summary({ items, subtotal, shippingCost, total }) {
  return (
    <div className="bg-cream p-6 md:p-8">
      <h2 className="font-display text-2xl">Order summary</h2>
      <ul className="mt-6 divide-y divide-line/80">
        {items.map((l) => (
          <li key={l.key} className="flex gap-4 py-4">
            <div className="relative w-16 shrink-0">
              <SmartImage photo={l.product.images[0]} alt={l.product.name} sizes="64px" width={200} className="aspect-[4/5]" />
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-espresso px-1 text-[10px] text-ivory tabular-nums">
                {l.qty}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display leading-snug">{l.product.name}</p>
              <p className="mt-0.5 text-xs text-taupe">{Object.values(l.options).join(' · ')}</p>
            </div>
            <p className="text-sm tabular-nums">{formatPrice(l.product.price * l.qty)}</p>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-2 border-t border-line pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-taupe">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-taupe">Shipping</dt>
          <dd className="tabular-nums">{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</dd>
        </div>
        <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4">
          <dt className="eyebrow">Total</dt>
          <dd className="font-display text-2xl tabular-nums">{formatPrice(total)}</dd>
        </div>
        <p className="text-xs text-taupe">Prices include VAT (illustrative).</p>
      </dl>
    </div>
  );
}

export default function Checkout() {
  usePageMeta('Checkout (demo)', 'Demo checkout for the ÉLORA concept store. No payment is taken.');
  const { items, subtotal, clearCart } = useCart();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [delivery, setDelivery] = useState('standard');
  const [status, setStatus] = useState('form'); // form | processing | complete
  const [snapshot, setSnapshot] = useState(null);
  const formRef = useRef(null);

  const standardCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const shippingCost = delivery === 'express' ? EXPRESS_SHIPPING : standardCost;
  const total = subtotal + shippingCost;

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name] && FIELDS[name] && !FIELDS[name].validate(value)) {
      setErrors((er) => ({ ...er, [name]: '' }));
    }
  };

  const onBlur = (e) => {
    const { name, value } = e.target;
    if (!FIELDS[name]) return;
    // Validate on blur only once the shopper has typed something, so tabbing past is not punished.
    if (value.trim() || errors[name]) setErrors((er) => ({ ...er, [name]: FIELDS[name].validate(value) }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [k, f.validate(values[k])]));
    setErrors(next);
    const firstInvalid = Object.keys(FIELDS).find((k) => next[k]);
    if (firstInvalid) {
      formRef.current?.querySelector(`#${firstInvalid}`)?.focus();
      return;
    }
    setStatus('processing');
    setTimeout(() => {
      setSnapshot({ items, subtotal, shippingCost, total, name: values.firstName, email: values.email, delivery });
      setStatus('complete');
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1100);
  };

  if (status === 'complete' && snapshot) {
    return (
      <PageTransition>
        <section className="container-luxe max-w-3xl py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold-deep">
              <Check size={22} strokeWidth={1.25} />
            </span>
            <p className="eyebrow mt-8 text-taupe">Demo checkout complete</p>
            <h1 className="mt-4 text-headline">Thank you, {snapshot.name}.</h1>
            <div className="mt-8 flex gap-4 border-l border-gold bg-cream/60 p-5 text-[0.9375rem] leading-relaxed">
              <Info size={18} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold-deep" />
              <p>
                This is a portfolio demo. <strong className="font-normal">No order was placed, nothing was charged, and no confirmation email was sent</strong> to{' '}
                {snapshot.email}. Your details were only held in this browser tab and have now been discarded.
              </p>
            </div>
            <div className="mt-10">
              <Summary items={snapshot.items} subtotal={snapshot.subtotal} shippingCost={snapshot.shippingCost} total={snapshot.total} />
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/collections">Continue browsing</Button>
              <Button to="/" variant="outline">
                Return home
              </Button>
            </div>
          </motion.div>
        </section>
      </PageTransition>
    );
  }

  if (items.length === 0) {
    return (
      <PageTransition>
        <section className="container-luxe flex flex-col items-center py-28 text-center md:py-36">
          <p className="eyebrow text-taupe">Checkout</p>
          <h1 className="mt-6 text-headline">Your bag is empty</h1>
          <p className="mt-4 max-w-sm text-taupe">Add a piece or two to your bag, then come back here to try the demo checkout.</p>
          <Button to="/collections" className="mt-10">
            Explore jewelry
          </Button>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="container-luxe pb-24 pt-10 md:pb-32 md:pt-14">
        <Link to="/collections" className="inline-flex items-center gap-2 text-sm text-taupe hover:text-espresso">
          <ArrowLeft size={14} strokeWidth={1.25} /> Continue shopping
        </Link>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-headline">Checkout</h1>
          <span className="eyebrow border border-gold px-3 py-1.5 text-gold-deep">Demo only</span>
        </div>
        <div className="mt-6 flex gap-3 bg-cream/70 p-4 text-sm text-cocoa">
          <Info size={16} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold-deep" />
          <p>ÉLORA is a fictional concept store. This checkout validates your entries but never takes payment, creates an order or stores your details.</p>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-12">
          <form ref={formRef} onSubmit={onSubmit} noValidate className="lg:col-span-7">
            <fieldset>
              <legend className="font-display text-2xl">Contact</legend>
              <div className="mt-6 grid gap-6">
                <Field name="email" value={values.email} error={errors.email} onChange={onChange} onBlur={onBlur} />
              </div>
            </fieldset>

            <fieldset className="mt-14">
              <legend className="font-display text-2xl">Delivery address</legend>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <Field name="firstName" value={values.firstName} error={errors.firstName} onChange={onChange} onBlur={onBlur} />
                <Field name="lastName" value={values.lastName} error={errors.lastName} onChange={onChange} onBlur={onBlur} />
                <Field name="address" value={values.address} error={errors.address} onChange={onChange} onBlur={onBlur} className="sm:col-span-2" />
                <Field name="city" value={values.city} error={errors.city} onChange={onChange} onBlur={onBlur} />
                <Field name="postalCode" value={values.postalCode} error={errors.postalCode} onChange={onChange} onBlur={onBlur} />
                <div>
                  <label htmlFor="country" className="eyebrow text-[0.625rem] text-taupe">
                    Country
                  </label>
                  <select id="country" name="country" value={values.country} onChange={onChange} className="field cursor-pointer">
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <Field name="phone" value={values.phone} error={errors.phone} onChange={onChange} onBlur={onBlur} />
              </div>
            </fieldset>

            <fieldset className="mt-14">
              <legend className="font-display text-2xl">Delivery method</legend>
              <div className="mt-6 grid gap-3">
                {[
                  { id: 'standard', label: 'Standard', time: '2–4 working days', cost: standardCost },
                  { id: 'express', label: 'Express', time: 'Next working day', cost: EXPRESS_SHIPPING },
                ].map((m) => (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 border p-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 ${
                      delivery === m.id ? 'border-espresso' : 'border-line hover:border-taupe'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <input type="radio" name="delivery" value={m.id} checked={delivery === m.id} onChange={() => setDelivery(m.id)} className="accent-espresso" />
                      <span>
                        <span className="block font-normal">{m.label}</span>
                        <span className="text-sm text-taupe">{m.time}</span>
                      </span>
                    </span>
                    <span className="text-sm tabular-nums">{m.cost === 0 ? 'Complimentary' : formatPrice(m.cost)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-14">
              <legend className="font-display text-2xl">Payment</legend>
              <div className="mt-6 flex gap-4 border border-dashed border-line p-6">
                <Lock size={18} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold-deep" />
                <div className="text-sm leading-relaxed text-cocoa">
                  <p className="font-normal text-espresso">Payment is disabled in this demo.</p>
                  <p className="mt-1">
                    No card or bank fields are shown on purpose. In a production store this step would hand off to a certified payment provider.
                  </p>
                </div>
              </div>
            </fieldset>

            <Button type="submit" disabled={status === 'processing'} className="mt-12 w-full sm:w-auto">
              {status === 'processing' ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" aria-hidden="true" />
                  Reviewing…
                </>
              ) : (
                <>Complete demo order · {formatPrice(total)}</>
              )}
            </Button>
            <p className="mt-4 text-xs text-taupe">Completing the demo shows a confirmation screen and empties your bag. Nothing is charged.</p>
          </form>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Summary items={items} subtotal={subtotal} shippingCost={shippingCost} total={total} />
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
