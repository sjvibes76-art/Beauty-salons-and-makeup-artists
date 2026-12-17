import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { GENERATED_IMAGES, REQUIRED_NOTICES, BRAND_CONFIG } from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail } from '../utils/salonLogic';

const BRIDAL_PACKAGES = [
  {
    name: 'Bride Only',
    price: '$450',
    details: 'Ideal for intimate elopements and city hall vows.',
    features: [
      'Day-of luxury bridal makeup + skin prep + faux lashes',
      'Day-of bridal hair styling (updo, chignon, or waves)',
      '90-minute in-studio Bridal Preview Trial',
      'Complimentary lip touch-up kit',
    ],
  },
  {
    name: 'Bride + Party',
    price: '$1,080',
    details: 'Bride plus up to 3 bridesmaids or mothers.',
    features: [
      'Complete Bride package with preview trial',
      'Hair & makeup for 3 bridal party members',
      'Custom morning-of beauty timeline coordination',
      'On-location travel within Austin city limits included',
    ],
    featured: true,
  },
  {
    name: 'Full Bridal Party',
    price: '$1,850',
    details: 'Bride plus up to 7 party members with 2+ artists.',
    features: [
      'Complete Bride package + 2-hour luxury preview trial',
      'Dedicated lead stylist + lead makeup artist + assistant',
      'Hair & makeup for 7 attendants or mothers',
      'Extended touch-up support through ceremony departure',
    ],
  },
];

export function BridalPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [venue, setVenue] = useState('');
  const [partySize, setPartySize] = useState('5');
  const [servicesNeeded, setServicesNeeded] = useState('Both Hair & Makeup');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !validateEmail(email) || !weddingDate || !venue.trim()) {
      setError('Please enter your name, valid email, wedding date, and venue city.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16 space-y-16">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Bridal & Events' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              On-Location &amp; In-Studio Bridal Atelier
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17] leading-tight">
              Calm, Radiant Bridal Beauty Across Central Texas
            </h1>
            <p className="text-base text-[#7C6D68] leading-relaxed">
              From sunlit Hill Country vineyards to downtown Austin ballrooms, our bridal team brings hydrated, flash-proof makeup and effortless hair styling right to your getting-ready suite.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#bridal-inquiry"
                className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors"
              >
                Inquire for Your Wedding Date
              </a>
              <Link
                to="/tools#timeline"
                className="px-6 py-3 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-medium hover:bg-[#F1E4D8] transition-colors"
              >
                Bridal Prep Checklist
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-[14px] shadow-lg border border-[#2B1B17]/10">
              <SafeImage
                src={GENERATED_IMAGES.bridalGlam}
                alt="Luxury bridal hair updo and dewy soft glam makeup"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Packages */}
      <section className="py-14 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Bridal Suites
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
              Bridal Hair &amp; Makeup Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {BRIDAL_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-[14px] p-7 border flex flex-col justify-between ${
                  pkg.featured
                    ? 'bg-[#2B1B17] text-[#FBF4EE] border-[#2B1B17]'
                    : 'bg-[#FBF4EE] text-[#2F2421] border-[#2B1B17]/10'
                }`}
              >
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-semibold">{pkg.name}</h3>
                  <p className={`text-sm ${pkg.featured ? 'text-[#FBF4EE]/80' : 'text-[#7C6D68]'}`}>
                    {pkg.details}
                  </p>
                  <p className="font-display text-3xl font-semibold tabular-nums">
                    Starting at {pkg.price}
                  </p>
                  <ul className="space-y-2.5 text-sm pt-2">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#EFD9C3]' : 'text-[#C2185B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#bridal-inquiry"
                  className="mt-6 block w-full text-center py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors"
                >
                  Request Date Availability
                </a>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="rounded-[14px] bg-[#FBF4EE] p-6 border border-[#2B1B17]/10 space-y-2">
              <h3 className="font-display text-xl font-semibold text-[#2B1B17] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                <span>Bridal Trial Sessions</span>
              </h3>
              <p className="text-sm text-[#7C6D68] leading-relaxed">
                Your 90-minute trial takes place in our {BRAND_CONFIG.cityState} studio 6–12 weeks before your wedding. We test skin wear, lash comfort, and veil/hairpin placement under both daylight and camera flash.
              </p>
            </div>
            <div className="rounded-[14px] bg-[#FBF4EE] p-6 border border-[#2B1B17]/10 space-y-2">
              <h3 className="font-display text-xl font-semibold text-[#2B1B17] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                <span>On-Location Travel Details</span>
              </h3>
              <p className="text-sm text-[#7C6D68] leading-relaxed">
                Travel within 25 miles of South Austin is complimentary for parties of 4+. Destination weddings across Dripping Springs, Fredericksburg, San Antonio, and Dallas are available with custom mileage/lodging quotes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bridal Gallery Strip + Inquiry Form */}
      <section id="bridal-inquiry" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-3xl font-semibold text-[#2B1B17]">Bridal Gallery</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] rounded-[14px] overflow-hidden">
              <SafeImage src={GENERATED_IMAGES.bridalGlam} alt="Bride with pearl chignon" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[3/4] rounded-[14px] overflow-hidden">
              <SafeImage src={GENERATED_IMAGES.hairTransformation} alt="Soft romantic bridal waves" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/3] col-span-2 rounded-[14px] overflow-hidden">
              <SafeImage src={GENERATED_IMAGES.makeupKit} alt="Luxury bridal makeup artistry kit" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8">
          <h2 className="font-display text-3xl font-semibold text-[#2B1B17] mb-2">
            Bridal &amp; Event Inquiry
          </h2>
          <p className="text-sm text-[#7C6D68] mb-6">
            Share your celebration details to receive a tailored proposal and trial scheduling options.
          </p>

          {submitted ? (
            <div className="rounded-[14px] bg-[#F1E4D8] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#2B1B17] font-semibold">
                <CheckCircle2 className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
                <span>Bridal Inquiry Recorded</span>
              </div>
              <p className="text-sm text-[#2F2421]">
                Thank you, {name}. We have saved your inquiry for {weddingDate} at {venue} ({partySize} guests · {servicesNeeded}). Call or text{' '}
                <a href={BRAND_CONFIG.phoneHref} className="text-[#C2185B] underline tabular-nums">
                  {BRAND_CONFIG.phoneDisplay}
                </a>{' '}
                if you have an urgent date hold.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2 rounded-full bg-[#2B1B17] text-[#FBF4EE] text-xs font-medium cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="br-name" className="block text-xs font-medium mb-1">
                    Full Name *
                  </label>
                  <input
                    id="br-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="br-email" className="block text-xs font-medium mb-1">
                    Email Address *
                  </label>
                  <input
                    id="br-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="br-date" className="block text-xs font-medium mb-1">
                    Wedding / Event Date *
                  </label>
                  <input
                    id="br-date"
                    type="date"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="br-venue" className="block text-xs font-medium mb-1">
                    Venue Name &amp; City *
                  </label>
                  <input
                    id="br-venue"
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g. Prospect House, Dripping Springs, TX"
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="br-count" className="block text-xs font-medium mb-1">
                    Number of People
                  </label>
                  <input
                    id="br-count"
                    type="number"
                    min={1}
                    max={25}
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="br-services" className="block text-xs font-medium mb-1">
                    Services Needed
                  </label>
                  <select
                    id="br-services"
                    value={servicesNeeded}
                    onChange={(e) => setServicesNeeded(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  >
                    <option>Both Hair &amp; Makeup</option>
                    <option>Bridal Makeup Only</option>
                    <option>Bridal Hair Only</option>
                    <option>Bridal Nails, Facials &amp; Day-Of</option>
                  </select>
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
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
              >
                Send Bridal Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
