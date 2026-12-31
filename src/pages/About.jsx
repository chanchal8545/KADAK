import { Leaf, HeartHandshake, Award, Coffee } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import { BRAND_INFO } from '../data/products';

const VALUES = [
  { icon: HeartHandshake, title: 'Warm Hospitality', text: 'Every pack is inspired by the Indian tradition of welcoming guests with the best cup in the house.' },
  { icon: Leaf, title: 'Freshness First', text: 'We focus on preserving natural aroma, strength, and flavour from packing to pouring.' },
  { icon: Award, title: 'Honest Quality', text: 'Transparent product claims — 100% Sooji with No Maida vermicelli and 99% Fat Free soya chunks.' },
  { icon: Coffee, title: 'Everyday Accessibility', text: 'Sizes designed for every budget, from ₹5 trial packs to 1kg family value packs.' },
];

const TIMELINE = [
  { step: '01', title: 'Careful Selection', desc: 'Selecting strong, aromatic tea leaves and wholesome food ingredients suited to Indian tastes.' },
  { step: '02', title: 'Signature Blending', desc: 'Crafting distinct profiles for Kadak Chai, Premium Tea, and the new Classic Tea range.' },
  { step: '03', title: 'Protective Packaging', desc: 'Sealed packing to keep freshness, strength, and hygiene intact until it reaches your kitchen.' },
  { step: '04', title: 'From Our Hands to Your Cup', desc: 'Served in homes as मेहमानो की पसन्द — bringing families and guests together every day.' },
];

export default function About() {
  return (
    <>
      <PageMeta title="About Us" description="Learn about Kashti (कश्ती) by TIVYAAN, our values, and our journey from garden to cup." />

      <section className="bg-kashti-forest py-16 text-kashti-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-kashti-gold">Our Story</span>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">
            About {BRAND_INFO.name} ({BRAND_INFO.hindiName}) by {BRAND_INFO.parentCompany}
          </h1>
          <p className="mt-2 font-hindi text-xl text-kashti-gold">{BRAND_INFO.tagline}</p>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-kashti-cream/80 sm:text-base">
            Founded in {BRAND_INFO.foundingYear}, {BRAND_INFO.name} was created with a simple mission: deliver honest, strong-tasting Indian chai and reliable everyday food essentials that families feel proud to serve their guests.
          </p>
        </div>
      </section>

      <section className="bg-kashti-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="What Drives Every Pack"
            hindiSub="हमारे मूल्य"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-kashti-green/10 bg-white p-6 shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-kashti-green/10 text-kashti-green">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-kashti-forest">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-kashti-text/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Process"
            title="From Garden to Cup"
            hindiSub="बागान से आपके कप तक"
          />
          <div className="mt-12 space-y-6">
            {TIMELINE.map((t) => (
              <div key={t.step} className="flex flex-col gap-4 rounded-2xl border border-kashti-green/10 bg-kashti-cream/60 p-6 sm:flex-row sm:items-center">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-kashti-green font-heading text-lg font-bold text-white">
                  {t.step}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-kashti-forest">{t.title}</h3>
                  <p className="mt-1 text-sm text-kashti-text/75">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
