import Button from '../components/Button';
import { PageTransition } from '../components/Motion';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound({ message = "The page you're looking for doesn't exist or has moved." }) {
  usePageMeta('Page not found');
  return (
    <PageTransition>
      <section className="container-luxe flex flex-col items-center py-28 text-center md:py-40">
        <p className="eyebrow text-taupe">Error 404</p>
        <h1 className="mt-6 text-display">
          Lost, <em className="italic text-gold-deep">beautifully.</em>
        </h1>
        <p className="mt-6 max-w-md text-[1.0625rem] text-taupe">{message}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/">Return home</Button>
          <Button to="/collections" variant="outline">
            Browse jewelry
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
