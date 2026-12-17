import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2 } from 'lucide-react';
import { PACKAGES, MEMBERSHIPS, REQUIRED_NOTICES } from '../data/salonData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail } from '../utils/salonLogic';

export function PackagesPage() {
  const [selectedTier, setSelectedTier] = useState<string>(MEMBERSHIPS[1].name);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !validateEmail(guestEmail)) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    setJoined(true);
  };

  return (
    <div className="py-12 lg:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Packages & Memberships' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Curated Bundles &amp; Monthly Clubs
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Packages &amp; Studio Memberships
            </h1>
            <p className="text-base text-[#7C6D68]">
              Lock in preferred USD rates for milestone days or enjoy consistent monthly hair, skin, and nail care with priority booking.
            </p>
          </div>
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-[14px] p-7 border flex flex-col justify-between ${
                pkg.featured
                  ? 'bg-[#2B1B17] text-[#FBF4EE] border-[#2B1B17]'
                  : 'bg-white/80 text-[#2F2421] border-[#2B1B17]/10'
              }`}
            >
              <div className="space-y-4">
                <p className={`text-xs font-medium ${pkg.featured ? 'text-[#EFD9C3]' : 'text-[#C2185B]'}`}>
                  {pkg.savingsText}
                </p>
                <h2 className="font-display text-2xl font-semibold">{pkg.name}</h2>
                <p className={`text-sm ${pkg.featured ? 'text-[#FBF4EE]/80' : 'text-[#7C6D68]'}`}>
                  {pkg.subtitle}
                </p>
                <div className="font-display text-3xl font-semibold tabular-nums">${pkg.priceUsd}</div>
                <ul className="space-y-2.5 text-sm pt-2">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.featured ? 'text-[#EFD9C3]' : 'text-[#C2185B]'}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/book"
                className="mt-6 block w-full text-center py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium"
              >
                Book Package
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Membership Tiers */}
      <section className="py-14 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Monthly Self-Care Club
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
              Glow, Shine &amp; VIP Atelier Memberships
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {MEMBERSHIPS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-[14px] p-7 border flex flex-col justify-between ${
                  tier.highlight
                    ? 'bg-[#FBF4EE] border-[#C2185B] shadow-md'
                    : 'bg-[#FBF4EE]/90 border-[#2B1B17]/10'
                }`}
              >
                <div className="space-y-4">
                  <p className="text-xs font-medium text-[#C2185B]">
                    {tier.highlight ? 'Most Popular Tier' : 'Monthly Membership'}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#2B1B17]">{tier.name}</h3>
                  <p className="text-sm text-[#7C6D68]">{tier.summary}</p>
                  <div className="font-display text-3xl font-semibold text-[#2B1B17] tabular-nums">
                    ${tier.monthlyUsd}
                    <span className="text-sm font-sans font-normal text-[#7C6D68]"> / month</span>
                  </div>
                  <ul className="space-y-2.5 text-sm pt-2">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#C2185B]" aria-hidden="true" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#membership-request"
                  onClick={() => setSelectedTier(tier.name)}
                  className="mt-6 block w-full text-center py-3 rounded-full bg-[#2B1B17] hover:bg-[#1A100D] text-[#FBF4EE] text-sm font-medium transition-colors"
                >
                  Select {tier.name}
                </a>
              </div>
            ))}
          </div>

          {/* Membership Request Form */}
          <div id="membership-request" className="rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 p-6 sm:p-8 max-w-2xl">
            <h3 className="font-display text-2xl font-semibold text-[#2B1B17] mb-2">
              Request Membership Enrollment
            </h3>
            <p className="text-sm text-[#7C6D68] mb-5">
              No online charge today—our studio concierge activates your membership at your next visit.
            </p>

            {joined ? (
              <div className="rounded-[14px] bg-[#E8DDF5]/60 p-5 space-y-2">
                <p className="font-semibold text-[#2B1B17] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
                  Membership Request Saved
                </p>
                <p className="text-sm text-[#2F2421]">
                  Thank you, {guestName}! Your interest in <strong>{selectedTier}</strong> has been recorded on screen. Mention this at check-in to activate your perks.
                </p>
              </div>
            ) : (
              <form onSubmit={handleJoin} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="mem-tier" className="block text-xs font-medium mb-1">
                      Tier
                    </label>
                    <select
                      id="mem-tier"
                      value={selectedTier}
                      onChange={(e) => setSelectedTier(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    >
                      {MEMBERSHIPS.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name} (${t.monthlyUsd}/mo)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="mem-name" className="block text-xs font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      id="mem-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="mem-email" className="block text-xs font-medium mb-1">
                      Email *
                    </label>
                    <input
                      id="mem-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                </div>
                <p className="text-xs text-[#7C6D68]">{REQUIRED_NOTICES.formHealthNotice}</p>
                {error && (
                  <p role="alert" className="text-sm text-[#C2185B] font-medium">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
                >
                  Request Membership
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
