import { Link } from 'react-router-dom';
import { Clock, Users, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import { RECIPES } from '../data/recipes';

export default function Recipes() {
  return (
    <>
      <PageMeta title="Recipes" description="Simple, comforting Indian recipes using Kashti Kadak Chai, Classic Tea, Premium Seviyan, Vermicelli, and Soya Chunks." />

      <section className="bg-kashti-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="From Our Kitchen"
            title="Recipes Made with Kashti"
            hindiSub="घर का स्वाद, कश्ती के साथ"
            description="Easy step-by-step recipes for kadak chai, masala chai, festive seviyan kheer, veg vermicelli, and hearty soya pulao."
          />

          <div className="mt-12 space-y-10">
            {RECIPES.map((recipe, idx) => (
              <article
                key={recipe.id}
                className="grid grid-cols-1 overflow-hidden rounded-3xl border border-kashti-green/10 bg-white shadow-card lg:grid-cols-12"
              >
                <div className={`flex items-center justify-center bg-kashti-cream/80 p-8 lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    loading="lazy"
                    className="h-60 w-auto object-contain drop-shadow-xl"
                  />
                </div>

                <div className="p-6 sm:p-8 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-kashti-green">
                    <span className="inline-flex items-center gap-1 rounded-full bg-kashti-green/10 px-3 py-1">
                      <Clock className="h-3.5 w-3.5" /> {recipe.prepTime}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-kashti-green/10 px-3 py-1">
                      <Users className="h-3.5 w-3.5" /> {recipe.servings}
                    </span>
                    <Link
                      to={`/products/${recipe.productId}`}
                      className="rounded-full bg-kashti-gold/25 px-3 py-1 text-kashti-forest hover:bg-kashti-gold/40"
                    >
                      Uses: {recipe.productUsed}
                    </Link>
                  </div>

                  <h2 className="mt-3 font-heading text-2xl font-bold text-kashti-forest sm:text-3xl">
                    {recipe.title}{' '}
                    <span className="font-hindi text-xl font-normal text-kashti-brown">({recipe.hindiTitle})</span>
                  </h2>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-kashti-brown">Ingredients</h3>
                      <ul className="mt-3 space-y-2 text-sm text-kashti-text/80">
                        {recipe.ingredients.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kashti-green" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-kashti-brown">Steps</h3>
                      <ol className="mt-3 space-y-2.5 text-sm text-kashti-text/80">
                        {recipe.steps.map((step, sIdx) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-kashti-green/10 text-xs font-bold text-kashti-green">
                              {sIdx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-kashti-green/10">
                    <Link
                      to={`/products/${recipe.productId}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-kashti-red hover:gap-2.5 transition-all"
                    >
                      View {recipe.productUsed} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
