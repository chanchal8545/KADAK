import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && CATEGORIES.some((c) => c.id === param)) {
      setActiveCategory(param);
    }
  }, [searchParams]);

  const handleFilter = (id) => {
    setActiveCategory(id);
    if (id === 'all') setSearchParams({});
    else setSearchParams({ category: id });
  };

  const filtered =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageMeta title="Products" description="Browse the full Kashti (कश्ती) range: Kadak Chai, Classic Tea, Premium Tea, Vermicelli, Seviyan, and Soya Chunks." />

      <section className="bg-kashti-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Catalogue"
            title="Kashti Tea & Kitchen Products"
            hindiSub="स्वाद और गुणवत्ता की पूरी श्रृंखला"
            description="Filter by category to explore our tea blends, 100% Sooji vermicelli, seviyan, and soya chunks."
          />

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleFilter(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === cat.id
                    ? 'bg-kashti-green text-white shadow-sm'
                    : 'border border-kashti-green/20 bg-white text-kashti-forest hover:border-kashti-green'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
