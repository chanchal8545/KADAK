import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <>
      <PageMeta title="Page Not Found" />
      <section className="flex min-h-[60vh] flex-col items-center justify-center bg-kashti-cream px-4 py-20 text-center">
        <p className="font-heading text-7xl font-bold text-kashti-green">404</p>
        <h1 className="mt-4 font-heading text-3xl font-bold text-kashti-forest">Page Not Found</h1>
        <p className="mt-2 max-w-md text-sm text-kashti-text/75">
          The page you are looking for might have been moved or does not exist. Let us take you back to a warm cup of Kashti.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-kashti-red px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#a81218]"
        >
          Back to Home
        </Link>
      </section>
    </>
  );
}
