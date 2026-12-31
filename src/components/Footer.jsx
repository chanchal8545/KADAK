import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/products';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-kashti-botanical text-kashti-cream/85">
      <div className="h-1.5 w-full bg-gradient-to-r from-kashti-leaf via-kashti-yellow to-kashti-gold" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-sm">
            <img
              src="/images/Kasti logo.png"
              alt="KASHTI by TIVYAAN Logo"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="mt-5 font-hindi text-xl font-semibold text-kashti-yellow">
            हर मेहमान की पसंद
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-kashti-cream/75">
            कश्ती कड़क चाय – Bringing rich Indian hospitality, fresh tea garden aroma, and honest kitchen essentials to every home.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/" className="transition hover:text-kashti-yellow">Home</Link></li>
            <li><Link to="/about" className="transition hover:text-kashti-yellow">About Us</Link></li>
            <li><Link to="/products" className="transition hover:text-kashti-yellow">Our Products</Link></li>
            <li><Link to="/recipes" className="transition hover:text-kashti-yellow">Tea Experience / Recipes</Link></li>
            <li><Link to="/distributor" className="inline-flex items-center gap-1 text-kashti-yellow transition hover:underline">Become a Distributor <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
            <li><Link to="/contact" className="transition hover:text-kashti-yellow">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-white">Our Range</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/products/kadak-chai" className="transition hover:text-kashti-yellow">Kashti Kadak Chai</Link></li>
            <li><Link to="/products/classic-tea" className="transition hover:text-kashti-yellow">Kashti Classic Tea</Link></li>
            <li><Link to="/products/premium-tea" className="transition hover:text-kashti-yellow">Kashti Premium Tea</Link></li>
            <li><Link to="/products/vermicelli" className="transition hover:text-kashti-yellow">Kashti Vermicelli</Link></li>
            <li><Link to="/products/premium-seviyan" className="transition hover:text-kashti-yellow">Premium Seviyan</Link></li>
            <li><Link to="/products/soya-chunks" className="transition hover:text-kashti-yellow">Soya & Mini Soya Chunks</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-white">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-kashti-cream/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kashti-yellow" />
              <span>{BRAND_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-kashti-yellow" />
              <span>{BRAND_INFO.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-kashti-yellow" />
              <span>{BRAND_INFO.email}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-kashti-yellow" />
              <span>FSSAI: {BRAND_INFO.fssaiNumber}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-kashti-cream/65 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name} ({BRAND_INFO.hindiName}) by {BRAND_INFO.parentCompany}. All rights reserved.</p>
          <p>Crafted with fresh warmth for every Indian home.</p>
        </div>
      </div>
    </footer>
  );
}
