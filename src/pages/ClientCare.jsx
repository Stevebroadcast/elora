import { Link } from 'react-router-dom';
import { PageTransition, Reveal } from '../components/Motion';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING, EXPRESS_SHIPPING } from '../data/products';
import { formatPrice } from '../utils/format';
import { usePageMeta } from '../hooks/usePageMeta';

const ringSizes = [
  { eu: '48', circ: '48.0', dia: '15.3', us: '4½' },
  { eu: '50', circ: '50.0', dia: '15.9', us: '5¼' },
  { eu: '52', circ: '52.0', dia: '16.6', us: '6' },
  { eu: '54', circ: '54.0', dia: '17.2', us: '7' },
  { eu: '56', circ: '56.0', dia: '17.8', us: '7¾' },
  { eu: '58', circ: '58.0', dia: '18.5', us: '8½' },
];

const sections = [
  { id: 'shipping', label: 'Shipping' },
  { id: 'returns', label: 'Returns' },
  { id: 'sizing', label: 'Size guide' },
  { id: 'jewelry-care', label: 'Jewelry care' },
];

function Block({ id, title, children }) {
  return (
    <Reveal as="section" className="scroll-mt-32 border-t border-line py-14" >
      <div id={id} className="grid gap-8 md:grid-cols-12">
        <h2 className="text-title md:col-span-4">{title}</h2>
        <div className="min-w-0 space-y-4 text-[1.0625rem] leading-relaxed text-cocoa md:col-span-8">{children}</div>
      </div>
    </Reveal>
  );
}

export default function ClientCare() {
  usePageMeta('Client Care', 'Shipping, returns, ring sizing and jewelry care for ÉLORA (illustrative policies).');
  return (
    <PageTransition>
      <section className="container-luxe pb-24 pt-14 md:pb-32 md:pt-20">
        <p className="eyebrow text-taupe">Client Care</p>
        <h1 className="mt-6 text-display">
          How we <em className="italic text-gold-deep">care.</em>
        </h1>
        <p className="mt-6 max-w-xl text-xs italic text-taupe">
          These policies are written for a fictional brand to make the concept feel complete. They are not a real offer.
        </p>
        <nav aria-label="On this page" className="mt-12">
          <ul className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <li key={s.id}>
                <Link to={`/client-care#${s.id}`} className="block rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-espresso">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-16">
          <Block id="shipping" title="Shipping">
            <p>
              Standard delivery takes 2–4 working days and costs {formatPrice(STANDARD_SHIPPING)}. It is complimentary on orders over{' '}
              {formatPrice(FREE_SHIPPING_THRESHOLD)}. Express next-working-day delivery is {formatPrice(EXPRESS_SHIPPING)}.
            </p>
            <p>Every order arrives in a recycled linen box with a care card and polishing cloth.</p>
          </Block>
          <Block id="returns" title="Returns">
            <p>Return unworn pieces in their original packaging within 30 days for a full refund. Engraved and made-to-order pieces are final sale.</p>
          </Block>
          <Block id="sizing" title="Size guide">
            <p>Measure the inside circumference of a ring that fits you well, or wrap a strip of paper around the base of your finger.</p>
            <div className="overflow-x-auto">
              <table className="mt-4 w-full min-w-[420px] text-left text-sm tabular-nums">
                <caption className="sr-only">Ring size conversion</caption>
                <thead>
                  <tr className="border-b border-espresso/30">
                    <th scope="col" className="eyebrow py-3 pr-4 font-medium">EU size</th>
                    <th scope="col" className="eyebrow py-3 pr-4 font-medium">Circumference (mm)</th>
                    <th scope="col" className="eyebrow py-3 pr-4 font-medium">Diameter (mm)</th>
                    <th scope="col" className="eyebrow py-3 font-medium">US size</th>
                  </tr>
                </thead>
                <tbody>
                  {ringSizes.map((r) => (
                    <tr key={r.eu} className="border-b border-line">
                      <td className="py-3 pr-4">{r.eu}</td>
                      <td className="py-3 pr-4">{r.circ}</td>
                      <td className="py-3 pr-4">{r.dia}</td>
                      <td className="py-3">{r.us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>
          <Block id="jewelry-care" title="Jewelry care">
            <p>Gold vermeil is a thick layer of gold over sterling silver. With a little care it keeps its warmth for years.</p>
            <ul className="space-y-2">
              {[
                'Put jewelry on last, after perfume, lotion and hairspray.',
                'Remove before swimming, bathing, exercising or sleeping.',
                'Store pieces separately in their pouch to avoid scratches.',
                'Polish gently with the cloth provided. Avoid chemical cleaners.',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </section>
    </PageTransition>
  );
}
