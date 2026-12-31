import { useState } from 'react';
import { Truck, TrendingUp, PackageCheck, Handshake, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import { BRAND_INFO } from '../data/products';

const BENEFITS = [
  { icon: PackageCheck, title: 'Fast-Moving Pack Sizes', text: 'Accessible ₹5, ₹10, 500g, and 1kg packs designed for quick retail turnover.' },
  { icon: TrendingUp, title: 'Multi-Category Portfolio', text: 'Sell Tea, Vermicelli, Seviyan, and Soya Chunks under one trusted brand umbrella.' },
  { icon: Truck, title: 'Dedicated Dispatch Support', text: 'Streamlined order coordination for distributors and wholesale partners.' },
  { icon: Handshake, title: 'Long-Term Partnership', text: 'Honest communication and growth-oriented support as we expand.' },
];

const STEPS = [
  { num: '1', title: 'Submit Your Details', desc: 'Share your city, state, and business profile using the form below.' },
  { num: '2', title: 'Discussion & Terms', desc: 'Our team connects with you to discuss territory, product range, and margins.' },
  { num: '3', title: 'First Dispatch', desc: 'Receive your opening stock and begin serving retailers in your area.' },
];

export default function Distributor() {
  const [form, setForm] = useState({ name: '', phone: '', city: '', state: '', businessType: 'Distributor', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta title="Become a Distributor" description="Partner with Kashti (कश्ती) by TIVYAAN as a distributor, wholesaler, or super stockist." />

      <section className="bg-kashti-forest py-16 text-kashti-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-kashti-gold">Trade Partnership</span>
          <h1 className="mt-3 font-heading text-4xl font-bold sm:text-5xl">
            Become a Kashti Distributor
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-kashti-cream/80 sm:text-base">
            Bring {BRAND_INFO.name} ({BRAND_INFO.hindiName}) by {BRAND_INFO.parentCompany} to retail shelves in your city. Fill out the enquiry form below and our team will reach out.
          </p>
        </div>
      </section>

      <section className="bg-kashti-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Partner With Us" title="Built for Steady Retail Demand" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="rounded-2xl border border-kashti-green/10 bg-white p-6 shadow-card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-kashti-green/10 text-kashti-green">
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-kashti-forest">{b.title}</h3>
                <p className="mt-2 text-sm text-kashti-text/75">{b.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-3xl font-bold text-kashti-forest">How It Works</h2>
              <div className="mt-6 space-y-5">
                {STEPS.map((s) => (
                  <div key={s.num} className="flex gap-4 rounded-2xl border border-kashti-green/10 bg-white p-5 shadow-card">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kashti-green font-bold text-white">
                      {s.num}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-kashti-forest">{s.title}</h3>
                      <p className="mt-1 text-sm text-kashti-text/75">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-kashti-green/10 bg-white p-6 shadow-soft sm:p-10 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-kashti-forest">Distributor Enquiry Form</h2>
              <p className="mt-1 text-sm text-kashti-text/70">Note: Connect this form to Formspree, EmailJS, or your backend API before going live.</p>

              {submitted ? (
                <div className="mt-8 rounded-2xl bg-kashti-green/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-kashti-green" />
                  <h3 className="mt-3 font-heading text-xl font-bold text-kashti-forest">Enquiry Recorded!</h3>
                  <p className="mt-2 text-sm text-kashti-text/75">
                    Thank you, {form.name}. Connect a form service to receive submissions directly in your email.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-full bg-kashti-green px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-kashti-forest">Full Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-kashti-forest">Phone Number *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-kashti-forest">City *</label>
                    <input
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green"
                      placeholder="e.g. Kanpur"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-kashti-forest">State *</label>
                    <input
                      required
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green"
                      placeholder="e.g. Uttar Pradesh"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-kashti-forest">Business Type</label>
                    <select
                      value={form.businessType}
                      onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-kashti-green/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-kashti-green"
                    >
                      <option>Distributor</option>
                      <option>Super Stockist</option>
                      <option>Wholesaler</option>
                      <option>Retailer / Kirana Store</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-kashti-forest">Message</label>
                    <textarea
                      rows="4"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green"
                      placeholder="Tell us about your current distribution network or product interest..."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-kashti-red py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a81218]"
                    >
                      Submit Distributor Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
