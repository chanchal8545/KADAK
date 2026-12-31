import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Coffee, ShieldCheck, Package, Sparkles, Truck, MessageCircle } from 'lucide-react';

const BLENDS = [
  {
    id: 'kadak',
    pill: 'हर मेहमान की पसंद',
    titleLine1: 'Pure Kadak Chai',
    titleLine2: 'for a Better Day',
    subtitle: 'कश्ती कड़क चाय — Rich, strong taste crafted for warm Indian mornings, evening breaks, and welcoming every guest.',
    image: '/images/Kashti kadak chai.png',
    alt: 'Kashti Kadak Chai Pack',
    ctaLink: '/products/kadak-chai',
    cardTitle: 'Find Your Blend',
    cardText: 'Explore Kadak, Classic & Premium tea packs crafted for every mood.',
    label: 'Kadak Chai',
  },
  {
    id: 'classic',
    pill: 'New Launch',
    titleLine1: 'Kashti Classic Tea',
    titleLine2: 'for Fine Aroma',
    subtitle: 'Ab chai ka har cup banega Classic! Strong & Fine blend designed for a smooth, aromatic cup every time.',
    image: '/images/Kashti classic chai.png',
    alt: 'Kashti Classic Tea Pack',
    ctaLink: '/products/classic-tea',
    cardTitle: 'Classic Taste',
    cardText: 'Strong & Fine blend with refined aroma for daily rituals.',
    label: 'Classic Tea',
  },
  {
    id: 'premium',
    pill: 'Everyday Freshness',
    titleLine1: 'Premium Tea',
    titleLine2: 'Strong & Refreshing',
    subtitle: 'A bright, invigorating blend made for households that love balanced strength and refreshing flavour.',
    image: '/images/KASHTI PREMIUM TEA.png',
    alt: 'Kashti Premium Tea Pack',
    ctaLink: '/products/premium-tea',
    cardTitle: 'Refreshing Blend',
    cardText: 'Balanced briskness and aroma in every cup you pour.',
    label: 'Premium Tea',
  },
];

const FEATURE_PILLS = [
  { icon: Coffee, title: 'Strong Kadak Taste', sub: 'Rich colour & aroma' },
  { icon: Leaf, title: 'Fresh Tea Blends', sub: 'Kadak, Classic & Premium' },
  { icon: ShieldCheck, title: 'Honest Quality', sub: '100% Sooji • 99% Fat Free Soya' },
  { icon: Package, title: 'Every Pack Size', sub: '₹5, ₹10, 500g & 1kg' },
];

const TRUST_BAR = [
  { icon: Leaf, title: 'Authentic Blends', sub: 'Crafted for Indian taste' },
  { icon: ShieldCheck, title: 'Honest Ingredients', sub: 'No Maida vermicelli' },
  { icon: Package, title: 'Value Packs', sub: '₹5 & ₹10 daily options' },
  { icon: Truck, title: 'Distributor Ready', sub: 'Trade enquiries open' },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const current = BLENDS[active];

  return (
    <section className="zencha-hero-bg -mt-[72px] w-full overflow-x-clip pb-10 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Editorial Headline & CTAs */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE4CA]/90 px-3.5 py-1.5 font-hindi text-xs font-semibold text-[#163020]">
              <Leaf className="h-3.5 w-3.5 text-[#287A43]" /> {current.pill}
            </span>

            <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.12] text-[#163020] sm:text-5xl">
              {current.titleLine1}
              <br />
              {current.titleLine2}
            </h1>

            <p className="mt-4 font-hindi text-sm leading-relaxed text-[#163020]/75 sm:text-base">
              {current.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/products"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#163020] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#234b32]"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/distributor"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#163020]/20 bg-white/75 px-6 py-3 text-sm font-semibold text-[#163020] backdrop-blur transition hover:bg-white"
              >
                <Sparkles className="h-4 w-4 text-[#287A43]" /> Become a Distributor
              </Link>
            </div>

            {/* Blend Switcher Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {BLENDS.map((b, i) => (
                <button
                  key={b.id}
                  onClick={() => setActive(i)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active === i
                      ? 'bg-[#163020] text-white'
                      : 'bg-white/65 text-[#163020]/75 hover:bg-white'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* CENTER: 4 Stacked Glass Benefit Pills */}
          <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 lg:col-span-3 lg:flex lg:flex-col">
            {FEATURE_PILLS.map((item) => (
              <div
                key={item.title}
                className="glass-panel flex items-center gap-3.5 rounded-2xl px-4 py-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#163020] text-white">
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-[#163020]">{item.title}</p>
                  <p className="truncate text-[11px] text-[#163020]/65">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Floating Glass Card + 100% STATIC Product Pack */}
          <div className="relative flex flex-col items-center lg:col-span-5 lg:items-end">
            <div className="glass-panel z-20 mb-4 w-full max-w-[260px] rounded-3xl p-5 lg:mb-0 lg:self-start">
              <div className="flex items-center gap-2 text-xs font-bold text-[#163020]">
                <Sparkles className="h-4 w-4 text-[#287A43]" />
                <span>{current.cardTitle}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#163020]/70">
                {current.cardText}
              </p>
              <Link
                to={current.ctaLink}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#163020] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#234b32]"
              >
                View Pack Details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className="mt-2.5 inline-flex w-full items-center justify-center gap-1 text-[11px] font-medium text-[#163020]/75 hover:underline"
              >
                <MessageCircle className="h-3 w-3" /> Quick Enquiry
              </Link>
            </div>

            {/* Dedicated Static Product Image (ZERO animation, ZERO transform) */}
            <div
              className="static-product-lock flex h-[280px] w-full items-end justify-center sm:h-[320px] lg:mt-4 lg:h-[360px] lg:justify-end"
              style={{
                animation: 'none',
                transform: 'none',
                transition: 'none',
                translate: 'none',
                rotate: 'none',
                scale: 'none',
              }}
            >
              <img
                src={current.image}
                alt={current.alt}
                draggable={false}
                className="static-product-lock block h-full w-auto max-w-full select-none object-contain drop-shadow-[0_20px_28px_rgba(22,48,32,0.22)]"
                style={{
                  animation: 'none',
                  transform: 'none',
                  transition: 'none',
                  translate: 'none',
                  rotate: 'none',
                  scale: 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Glass Trust Strip */}
        <div className="glass-panel mt-10 grid grid-cols-2 gap-4 rounded-3xl px-5 py-4 sm:px-8 lg:grid-cols-4">
          {TRUST_BAR.map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCE4CA] text-[#163020]">
                <item.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#163020]">{item.title}</p>
                <p className="truncate text-[11px] text-[#163020]/65">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
