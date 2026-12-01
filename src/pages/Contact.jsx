import { useState } from 'react';
import { Check, Clock, Mail, MapPin } from 'lucide-react';
import Button from '../components/Button';
import { PageTransition, Reveal } from '../components/Motion';
import { isValidEmail } from '../utils/format';
import { usePageMeta } from '../hooks/usePageMeta';

const TOPICS = ['A question about a piece', 'Sizing help', 'An existing order', 'Press & collaborations', 'Something else'];

export default function Contact() {
  usePageMeta('Contact', 'Contact the ÉLORA client care team (concept project).');
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = (f) => ({
    name: f.name.trim() ? '' : 'Enter your name.',
    email: !f.email.trim() ? 'Enter your email address.' : !isValidEmail(f.email) ? 'Enter an email in the format name@example.com.' : '',
    message: f.message.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.',
  });

  const onChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: validate(next)[e.target.name] }));
  };
  const onBlur = (e) => {
    if (e.target.value.trim()) setErrors((er) => ({ ...er, [e.target.name]: validate(form)[e.target.name] }));
  };
  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate(form);
    setErrors(er);
    const first = Object.keys(er).find((k) => er[k]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setSent(true);
  };

  const err = (k) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 text-xs text-danger">
        {errors[k]}
      </p>
    ) : null;

  return (
    <PageTransition>
      <section className="container-luxe grid gap-16 pb-24 pt-14 md:pb-32 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-taupe">Client Care</p>
          <h1 className="mt-6 text-display">
            Let's <em className="italic text-gold-deep">talk.</em>
          </h1>
          <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-cocoa">
            Questions about a piece, sizing or a gift? Our client care team would usually reply within one working day.
          </p>
          <ul className="mt-12 grid gap-6 text-[0.9375rem]">
            <li className="flex gap-4">
              <Mail size={18} strokeWidth={1.25} className="mt-1 text-gold-deep" />
              <div>
                <p className="eyebrow text-[0.625rem] text-taupe">Email</p>
                <p className="mt-1 select-all">care@elora.example</p>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin size={18} strokeWidth={1.25} className="mt-1 text-gold-deep" />
              <div>
                <p className="eyebrow text-[0.625rem] text-taupe">Studio</p>
                <p className="mt-1">A fictional atelier. There is no physical location.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock size={18} strokeWidth={1.25} className="mt-1 text-gold-deep" />
              <div>
                <p className="eyebrow text-[0.625rem] text-taupe">Hours</p>
                <p className="mt-1">Monday to Friday, 9:00–18:00 CET</p>
              </div>
            </li>
          </ul>
          <p className="mt-10 text-xs italic text-taupe">The address above uses the reserved .example domain, so nothing can be sent to it.</p>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          {sent ? (
            <div className="flex h-full flex-col justify-center border border-line p-8 md:p-12" role="status">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold-deep">
                <Check size={20} strokeWidth={1.25} />
              </span>
              <h2 className="mt-6 text-title">Thank you, {form.name.trim().split(' ')[0]}.</h2>
              <p className="mt-4 text-taupe">
                Your message passed validation, but this is a portfolio demo: it was not sent or stored, and no one will reply.
              </p>
              <Button
                variant="outline"
                className="mt-8 self-start"
                onClick={() => {
                  setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
                  setSent(false);
                }}
              >
                Write another message
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-8 bg-cream/60 p-6 sm:p-10">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="eyebrow text-[0.625rem] text-taupe">Name</label>
                  <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={onChange} onBlur={onBlur} aria-invalid={errors.name ? 'true' : 'false'} aria-describedby={errors.name ? 'contact-name-error' : undefined} className="field" />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="contact-email" className="eyebrow text-[0.625rem] text-taupe">Email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} onBlur={onBlur} aria-invalid={errors.email ? 'true' : 'false'} aria-describedby={errors.email ? 'contact-email-error' : undefined} className="field" />
                  {err('email')}
                </div>
              </div>
              <div>
                <label htmlFor="contact-topic" className="eyebrow text-[0.625rem] text-taupe">Topic</label>
                <select id="contact-topic" name="topic" value={form.topic} onChange={onChange} className="field cursor-pointer">
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="eyebrow text-[0.625rem] text-taupe">Message</label>
                <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={onChange} onBlur={onBlur} aria-invalid={errors.message ? 'true' : 'false'} aria-describedby={errors.message ? 'contact-message-error' : undefined} className="field resize-y" />
                {err('message')}
              </div>
              <Button type="submit" className="justify-self-start">
                Send message
              </Button>
            </form>
          )}
        </Reveal>
      </section>
    </PageTransition>
  );
}
