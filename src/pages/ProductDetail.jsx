import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, BRAND_INFO } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-bold text-kashti-forest">Product Not Found</h1>
        <p className="mt-3 text-sm text-kashti-text/75">We could not find the product you are looking for.</p>
        <Link to="/products" className="mt-6 inline-block rounded-full bg-kashti-green px-6 py-3 text-sm font-semibold text-white">
          Back to Products
        </Link>
      </div>
    );
  }

  const activeVariant = product.variants[selectedIdx] || product.variants[0];
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <PageMeta title={product.name} description={product.shortDescription} />

      <section className="bg-kashti-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-medium text-kashti-green hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Products
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-10 rounded-3xl border border-kashti-green/10 bg-white p-6 shadow-soft sm:p-10 lg:grid-cols-2">
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-kashti-cream/70 p-8">
              <img
                src={activeVariant.image || product.image}
                alt={`${product.name} - ${activeVariant.label}`}
                className="max-h-96 w-auto object-contain drop-shadow-xl transition-all duration-300"
              />
            </div>

            <div>
              {product.badge && (
                <span className="inline-block rounded-full bg-kashti-green/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-kashti-green">
                  {product.badge}
                </span>
              )}
              <h1 className="mt-3 font-heading text-3xl font-bold text-kashti-forest sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 font-hindi text-xl text-kashti-brown">{product.hindiName}</p>
              <p className="mt-4 text-sm leading-relaxed text-kashti-text/80 sm:text-base">
                {product.description}
              </p>

              {/* Variants */}
              <div className="mt-7">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-kashti-text/60">
                  Available Pack Variants
                </h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.label}
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-xl border px-4 py-2.5 text-left transition ${
                        selectedIdx === idx
                          ? 'border-kashti-green bg-kashti-green/10 text-kashti-forest'
                          : 'border-kashti-green/15 bg-white text-kashti-text/80 hover:border-kashti-green/50'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{v.label}</span>
                      <span className="block text-xs text-kashti-brown">{v.tag}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-7">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-kashti-text/60">
                  Product Highlights
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-kashti-text/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-kashti-green" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/distributor"
                  className="inline-flex items-center gap-2 rounded-full bg-kashti-red px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a81218]"
                >
                  Bulk / Distributor Enquiry
                </Link>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Kashti by TIVYAAN, I would like to enquire about ${product.name} (${activeVariant.label}).`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-kashti-green px-6 py-3 text-sm font-semibold text-kashti-green transition hover:bg-kashti-green hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="font-heading text-2xl font-bold text-kashti-forest sm:text-3xl">
              More from Kashti
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
