import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-kashti-green/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-soft">
      <Link
        to={`/products/${product.id}`}
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-kashti-cream via-[#f6edd6] to-[#eaf2e3] p-5 sm:p-6"
      >
        {product.badge && (
          <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-kashti-botanical px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-kashti-yellow shadow-sm sm:left-4 sm:top-4 sm:px-3.5 sm:text-[11px]">
            {product.badge}
          </span>
        )}
        {/* Static product packaging — no hover zoom, no transform */}
        <img
          src={product.image}
          alt={product.alt || product.name}
          loading="lazy"
          draggable={false}
          className="h-full w-full max-w-full select-none object-contain drop-shadow-md"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-kashti-brown sm:text-xs">
          {product.categoryLabel}
        </span>
        <Link to={`/products/${product.id}`} className="mt-1">
          <h3 className="font-heading text-lg font-bold text-kashti-botanical transition-colors hover:text-kashti-green sm:text-xl">
            {product.name}
          </h3>
        </Link>
        <p className="font-hindi text-sm font-medium text-kashti-green">{product.hindiName}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-kashti-text/75">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-kashti-green/10 pt-4">
          <span className="rounded-full bg-kashti-cream px-3 py-1 text-xs font-semibold text-kashti-brown">
            {product.variants.length > 1 ? `${product.variants.length} Pack Sizes` : product.variants[0]?.label}
          </span>
          <Link
            to={`/products/${product.id}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-bold text-kashti-green transition-colors hover:text-kashti-botanical"
          >
            Explore Product <ArrowRight className="h-4 w-4 text-kashti-gold" />
          </Link>
        </div>
      </div>
    </div>
  );
}
