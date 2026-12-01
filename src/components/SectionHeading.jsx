import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Motion';

export default function SectionHeading({ id, eyebrow, title, intro, link, align = 'split' }) {
  return (
    <Reveal
      className={
        align === 'center'
          ? 'mx-auto max-w-2xl text-center'
          : 'flex flex-col gap-6 md:flex-row md:items-end md:justify-between'
      }
    >
      <div className={align === 'center' ? '' : 'max-w-2xl'}>
        {eyebrow && <p className="eyebrow mb-5 text-taupe">{eyebrow}</p>}
        <h2 id={id} className="text-headline">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-taupe">{intro}</p>}
      </div>
      {link && (
        <Link to={link.to} className="group inline-flex shrink-0 items-center gap-3 eyebrow">
          <span className="link-line pb-1">{link.label}</span>
          <ArrowRight size={14} strokeWidth={1.25} className="transition-transform duration-500 group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}
