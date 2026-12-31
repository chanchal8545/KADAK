import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Sprout, Sun, Flame, Coffee, Truck, MessageCircle, ShieldCheck } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, BRAND_INFO } from '../data/products';

const GARDEN_JOURNEY = [
  {
    step: '01',
    icon: Sun,
    title: 'Assam Tea Gardens',
    text: 'Inspired by sunlit mist-kissed hills where bold, malty character is born.',
  },
  {
    step: '02',
    icon: Leaf,
    title: 'Fresh Tea Leaves',
    text: 'Focused on rich leaf selection to deliver natural strength and inviting aroma.',
  },
  {
    step: '03',
    icon: Sprout,
    title: 'Careful Blending',
    text: 'Balanced profiles for Kadak Chai, Classic Tea, and refreshing Premium Tea.',
  },
  {
    step: '04',
    icon: Flame,
    title: 'Sealed Freshness',
    text: 'Packed to protect aroma and crisp strength from our facility to your kitchen.',
  },
  {
    step: '05',
    icon: Coffee,
    title: 'The Perfect Cup',
    text: 'Poured steaming hot for family mornings, evening adda, and guest welcomes.',
  },
];

export default function Home() {
  const teaProducts = PRODUCTS.filter((p) => p.category === 'tea');
  const kitchenProducts = PRODUCTS.filter((p) => p.category !== 'tea');

  return (
    <>
      <PageMeta
        title="KASHTI (कश्ती) by TIVYAAN — हर मेहमान की पसंद"
        description="Premium Indian tea and food brand. Explore Kashti Kadak Chai, Classic Tea, Premium Tea, Vermicelli, Seviyan & Soya Chunks."
      />

      {/* 1. Art-Directed Editorial Hero */}
      <HeroSlider />

      {/* 2. Brand Manifesto Strip (Pure White — Spacious Editorial) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="font-hindi text-sm font-bold uppercase tracking-[0.2em] text-kashti-green">
            Kashti by {BRAND_INFO.parentCompany}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-snug text-kashti-forest sm:text-5xl">
            Great hospitality begins before the first word is spoken — it begins with a{' '}
            <span className="italic text-kashti-green">great cup of chai.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-kashti-text/75 sm:text-base">
            We craft strong, trustworthy Indian tea and wholesome kitchen staples designed around everyday homes—from handy ₹5 & ₹10 daily packs to generous family packs.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-kashti-forest/10 pt-10 sm:grid-cols-4">
            <div>
              <p className="font-heading text-3xl font-extrabold text-kashti-green sm:text-4xl">3</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-kashti-brown">Tea Blends</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-extrabold text-kashti-green sm:text-4xl">100%</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-kashti-brown">Sooji Vermicelli</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-extrabold text-kashti-green sm:text-4xl">99%</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-kashti-brown">Fat Free Soya</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-extrabold text-kashti-green sm:text-4xl">₹5/₹10</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-kashti-brown">Daily Packs</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Immersive Tea Story: "From the Gardens to Your Cup" (Deep Forest) */}
      <section className="relative bg-kashti-forest py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-kashti-lime/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-kashti-lime">
                <Leaf className="h-3.5 w-3.5" /> Our Tea Story
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-5xl">
                From the Gardens to Your Cup
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Every sip carries the warmth of careful selection, signature blending, and sealed freshness crafted for Indian palates.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {GARDEN_JOURNEY.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-bold text-kashti-yellow">{item.step}</span>
                    <item.icon className="h-5 w-5 text-kashti-lime" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curved transition to Warm Ivory */}
      <div className="bg-kashti-forest">
        <svg viewBox="0 0 1440 48" className="block w-full fill-[#FFF8E9]" aria-hidden="true">
          <path d="M0,48 L0,20 C420,64 1020,-8 1440,32 L1440,48 Z" />
        </svg>
      </div>

      {/* 4. Signature Tea Collection (Warm Ivory — Asymmetric Editorial Grid) */}
      <section className="bg-kashti-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-kashti-green">
                Signature Teas
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-kashti-forest sm:text-5xl">
                Crafted for Every Kind of Chai Lover
              </h2>
            </div>
            <Link
              to="/products?category=tea"
              className="inline-flex items-center gap-2 border-b-2 border-kashti-green pb-1 text-sm font-bold text-kashti-forest transition hover:text-kashti-green"
            >
              View All Teas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {teaProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Vibrant Sunshine Yellow Highlight Band */}
      <section className="bg-kashti-yellow py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 sm:px-8 lg:flex-row">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-block rounded-full bg-kashti-forest px-4 py-1 text-xs font-bold uppercase tracking-widest text-kashti-yellow">
              Honest Value
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-kashti-forest sm:text-4xl">
              Big Flavour in Everyday ₹5 & ₹10 Packs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-kashti-forest/85 sm:text-base">
              Built for Indian households and fast-moving kirana shelves—from Kadak Chai daily packs to 25% Extra Vermicelli and 20% Extra Soya Chunks.
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex min-h-[52px] shrink-0 items-center gap-2 rounded-full bg-kashti-forest px-8 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-kashti-green"
          >
            Explore Full Catalogue <ArrowRight className="h-4 w-4 text-kashti-yellow" />
          </Link>
        </div>
      </section>

      {/* 6. Kashti Kitchen Collection (Pure White) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-kashti-brown">
                Kashti Kitchen
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-kashti-forest sm:text-4xl">
                Wholesome Essentials for Everyday Meals
              </h2>
            </div>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 text-sm font-bold text-kashti-green hover:underline"
            >
              See Recipes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {kitchenProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Trade Partnership & Contact Split (Warm Ivory) */}
      <section className="bg-kashti-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[2rem] bg-kashti-green p-8 text-white shadow-editorial sm:p-12 lg:col-span-7">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-kashti-yellow">
                  <Truck className="h-3.5 w-3.5" /> Distribution
                </span>
                <h2 className="mt-5 font-heading text-3xl font-extrabold sm:text-4xl">
                  Partner With Kashti in Your City
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                  We welcome distributors, super stockists, and wholesalers to bring our high-demand tea and kitchen essentials to retail counters nationwide.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/distributor"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-kashti-yellow px-8 py-3.5 text-sm font-bold text-kashti-forest transition hover:bg-[#e5b532]"
                >
                  Apply for Distributorship <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[2rem] border border-kashti-forest/10 bg-white p-8 shadow-soft sm:p-12 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-kashti-brown">
                  <ShieldCheck className="h-4 w-4 text-kashti-green" /> Direct Support
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold text-kashti-forest">
                  Questions or Bulk Orders?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-kashti-text/75">
                  Reach out directly for product enquiries, pack details, or dealership discussions.
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-kashti-forest px-6 py-3 text-sm font-bold text-white transition hover:bg-kashti-green"
                >
                  <MessageCircle className="h-4 w-4 text-kashti-yellow" /> Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
