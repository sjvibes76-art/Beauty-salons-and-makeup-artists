import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_CONFIG } from '../data/salonData';

const PRIMARY_NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Bridal', to: '/bridal' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Team', to: '/team' },
];

const MORE_NAV = [
  { label: 'Transformations Gallery', to: '/gallery' },
  { label: 'Packages & Memberships', to: '/packages' },
  { label: 'Gift Cards', to: '/gift-cards' },
  { label: 'Studio Shop', to: '/shop' },
  { label: 'Beauty Academy', to: '/academy' },
  { label: 'Beauty Quiz & Bridal Tools', to: '/tools' },
  { label: 'About Us', to: '/about' },
  { label: 'Client Reviews', to: '/reviews' },
  { label: 'Beauty Journal', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const location = useLocation();

  const isExploreActive = MORE_NAV.some((item) => location.pathname === item.to || location.pathname.startsWith(item.to + '/'));

  return (
    <header className="sticky top-0 z-40 bg-[#FBF4EE]/95 backdrop-blur-md border-b border-[#2B1B17]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          aria-label={`${BRAND_CONFIG.name} Home`}
          className="shrink-0 whitespace-nowrap focus-visible:rounded-lg"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo variant="dark" compact />
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C2185B] border-[#C2185B]'
                    : 'text-[#2F2421] border-transparent hover:text-[#2B1B17] hover:border-[#2B1B17]/30'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* Explore Dropdown for Secondary Pages */}
          <div
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button
              type="button"
              aria-expanded={exploreOpen}
              onClick={() => setExploreOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 ${
                isExploreActive
                  ? 'text-[#C2185B] border-[#C2185B]'
                  : 'text-[#2F2421] border-transparent hover:text-[#2B1B17]'
              }`}
            >
              Explore
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {exploreOpen && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-[#FBF4EE] border border-[#2B1B17]/12 rounded-[14px] shadow-xl p-2 grid grid-cols-1 gap-0.5">
                  {MORE_NAV.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setExploreOpen(false)}
                      className={({ isActive }) =>
                        `px-3.5 py-2 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'bg-[#E8DDF5]/60 text-[#C2185B] font-medium'
                            : 'text-[#2F2421] hover:bg-[#F1E4D8]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Phone & Primary Fuchsia CTA */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <a
            href={BRAND_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2B1B17] hover:text-[#C2185B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#C2185B]" aria-hidden="true" />
            {BRAND_CONFIG.phoneDisplay}
          </a>
          <Link
            to="/book"
            className="px-5 py-2.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <Link
            to="/book"
            className="px-4 py-2 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs font-medium whitespace-nowrap shrink-0"
          >
            Book
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="p-2.5 rounded-full border border-[#2B1B17]/15 text-[#2B1B17] hover:bg-[#F1E4D8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FBF4EE] border-t border-[#2B1B17]/10 max-h-[80vh] overflow-y-auto px-5 py-6 space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-[#2B1B17]/10">
            <BrandLogo variant="dark" compact />
            <a
              href={BRAND_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2185B] tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {BRAND_CONFIG.phoneDisplay}
            </a>
          </div>

          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {[...PRIMARY_NAV, ...MORE_NAV].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8DDF5]/70 text-[#C2185B]'
                      : 'text-[#2F2421] hover:bg-[#F1E4D8]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/book"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white font-medium text-sm"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
