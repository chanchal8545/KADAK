import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Our Teas' },
  { to: '/about', label: 'About' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-2.5 sm:px-7">
        <Link to="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <img
            src="/images/Kasti logo.png"
            alt="KASHTI by TIVYAAN Logo"
            className="h-12 w-auto origin-left scale-150 object-contain sm:h-14 sm:scale-[1.85] lg:scale-[2.1]"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'font-semibold text-[#163020] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#163020]'
                    : 'text-[#163020]/70 hover:text-[#163020]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/distributor"
            className="rounded-full bg-[#163020] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#214730]"
          >
            Become a Distributor
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#163020] hover:bg-[#163020]/10 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="glass-panel mx-auto mt-2 max-w-7xl rounded-3xl px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-[#163020]/10 font-semibold text-[#163020]' : 'text-[#163020]/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/distributor"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#163020] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Become a Distributor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
