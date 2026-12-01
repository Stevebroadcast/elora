import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { isValidEmail } from '../utils/format';
import { EASE, Reveal } from './Motion';

/**
 * Newsletter sign-up with blur-first validation. No mailing service is
 * connected, so the success state says plainly that nothing was stored.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const error = !email.trim() ? 'Enter your email address.' : !isValidEmail(email) ? 'Enter an email in the format name@example.com.' : '';
  // Blur-first: complain only after the field was left with something typed, or on submit.
  const showError = touched && error;

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (error) return;
    setStatus('sending');
    setTimeout(() => setStatus('done'), 700);
  };

  return (
    <section id="newsletter" className="container-luxe scroll-mt-28 py-24 md:py-32" aria-labelledby="newsletter-title">
      <div className="grid gap-12 border-y border-line py-16 md:py-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow text-taupe">The ÉLORA letter</p>
          <h2 id="newsletter-title" className="mt-6 text-headline">
            A little elegance <em className="italic text-gold-deep">in your inbox.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-end">
          <p className="max-w-md text-[1.0625rem] leading-relaxed text-taupe">
            New collections, styling notes and the occasional private preview. One letter a month, never more.
          </p>
          <AnimatePresence mode="wait">
            {status === 'done' ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-10 flex items-start gap-4 border-l border-gold pl-5"
                role="status"
              >
                <Check size={18} strokeWidth={1.5} className="mt-1 shrink-0 text-gold-deep" />
                <div>
                  <p className="font-display text-xl">Thank you. You're on the list.</p>
                  <p className="mt-2 text-sm text-taupe">
                    This is a portfolio demo, so {email.trim()} was validated but not stored or sent anywhere.
                  </p>
                  <button
                    type="button"
                    className="mt-4 text-sm underline underline-offset-4 hover:text-gold-deep"
                    onClick={() => {
                      setEmail('');
                      setTouched(false);
                      setStatus('idle');
                    }}
                  >
                    Use a different email
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} noValidate className="mt-10" exit={{ opacity: 0 }}>
                <label htmlFor="newsletter-email" className="eyebrow text-espresso">
                  Email address
                </label>
                <div className="mt-2 flex items-end gap-4">
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => email.trim() && setTouched(true)}
                    aria-invalid={showError ? 'true' : 'false'}
                    aria-describedby={showError ? 'newsletter-error' : undefined}
                    placeholder="name@example.com"
                    className="field text-lg"
                  />
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group flex h-12 shrink-0 items-center gap-3 border-b border-espresso pb-1 eyebrow"
                  >
                    {status === 'sending' ? 'Joining…' : 'Subscribe'}
                    <ArrowRight size={14} strokeWidth={1.25} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                <p id="newsletter-error" className="mt-3 min-h-[1.25rem] text-sm text-danger" aria-live="polite">
                  {showError ? error : ''}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
