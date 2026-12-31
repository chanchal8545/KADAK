import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SectionHeading from '../components/SectionHeading';
import { BRAND_INFO } from '../data/products';

const FAQS = [
  {
    q: 'What pack sizes are available for Kashti Kadak Chai?',
    a: 'Kashti Kadak Chai is available in ₹5 pack, ₹10 pack, 500g pack (100% Premium Quality), and 1kg pack (100% Premium Quality).',
  },
  {
    q: 'Does Kashti Vermicelli contain Maida?',
    a: 'No. Kashti Vermicelli is made with 100% Sooji and No Maida, and comes in a ₹10 pack with 25% Extra.',
  },
  {
    q: 'How can I apply for Kashti distributorship?',
    a: 'Visit the Distributor page and submit your name, phone, city, state, and business type. Our team will connect with you.',
  },
  {
    q: 'Where can I update the address, phone number, and FSSAI number?',
    a: 'All business placeholders are stored in one file: src/data/products.js under BRAND_INFO.',
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageMeta title="Contact Us" description="Get in touch with Kashti (कश्ती) by TIVYAAN for product or distribution enquiries." />

      <section className="bg-kashti-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Contact Kashti by TIVYAAN"
            hindiSub="हमसे संपर्क करें"
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-kashti-green/10 bg-white p-6 shadow-card">
                <ul className="space-y-4 text-sm text-kashti-text/80">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-kashti-green" />
                    <span>{BRAND_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-kashti-green" />
                    <span>{BRAND_INFO.phone}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-kashti-green" />
                    <span>{BRAND_INFO.email}</span>
                  </li>
                </ul>

                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Kashti by TIVYAAN, I have a query.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-kashti-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0b5229]"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>

              <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-kashti-green/35 bg-white/70 p-6 text-center text-sm text-kashti-text/65">
                [Google Map Embed Placeholder — Paste your Google Maps iframe here after updating the real address]
              </div>
            </div>

            <div className="rounded-3xl border border-kashti-green/10 bg-white p-6 shadow-soft sm:p-10 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-kashti-forest">Send Us a Message</h2>
              {sent ? (
                <div className="mt-8 rounded-2xl bg-kashti-green/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-kashti-green" />
                  <p className="mt-3 font-semibold text-kashti-forest">Message preview submitted!</p>
                  <button onClick={() => setSent(false)} className="mt-4 rounded-full bg-kashti-green px-5 py-2 text-xs font-semibold text-white">
                    Send Another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input required placeholder="Full Name *" className="w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green" />
                    <input required placeholder="Phone or Email *" className="w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green" />
                  </div>
                  <input placeholder="Subject" className="w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green" />
                  <textarea required rows="4" placeholder="Your message *" className="w-full rounded-xl border border-kashti-green/20 px-4 py-2.5 text-sm outline-none focus:border-kashti-green" />
                  <button type="submit" className="w-full rounded-full bg-kashti-red py-3 text-sm font-semibold text-white transition hover:bg-[#a81218]">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-center font-heading text-3xl font-bold text-kashti-forest">Frequently Asked Questions</h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => (
                <div key={faq.q} className="overflow-hidden rounded-2xl border border-kashti-green/10 bg-white">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-kashti-forest"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <p className="border-t border-kashti-green/10 px-6 py-4 text-sm text-kashti-text/75">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
