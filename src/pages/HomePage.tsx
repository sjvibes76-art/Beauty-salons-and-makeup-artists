import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Sparkles,
  Check,
  Instagram,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  HERO_SLIDES,
  TRUST_POINTS,
  HOME_SERVICES_OVERVIEW,
  SERVICES_MENU,
  GALLERY_TRANSFORMATIONS,
  STYLISTS,
  PACKAGES,
  PARTNER_BRANDS,
  WHY_CHOOSE_US,
  IMPACT_COUNTERS,
  TESTIMONIALS,
  BLOG_POSTS,
  GENERATED_IMAGES,
} from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { useSalon } from '../context/SalonContext';

const IG_GALLERY = [
  { img: GENERATED_IMAGES.salonInterior, caption: 'Morning light on South Congress' },
  { img: GENERATED_IMAGES.hairTransformation, caption: 'Honey-caramel dimensional balayage' },
  { img: GENERATED_IMAGES.bridalGlam, caption: 'Effortless pearl chignon & dewy skin' },
  { img: GENERATED_IMAGES.nailsSkincare, caption: 'Milky BIAB manicure & barrier serum' },
  { img: GENERATED_IMAGES.makeupKit, caption: 'Sanitized pro kit ready for bridal glam' },
  { img: GENERATED_IMAGES.founderPortrait, caption: 'Founder Elena Vance in the studio' },
];

export function HomePage() {
  const navigate = useNavigate();
  const { openDiscountModal } = useSalon();

  const [slideIdx, setSlideIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Floating quick booking bar state
  const [quickService, setQuickService] = useState(SERVICES_MENU[0].id);
  const [quickDate, setQuickDate] = useState('2026-12-22');
  const [quickTime, setQuickTime] = useState('10:30 AM');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const handleQuickBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      service: quickService,
      date: quickDate,
      time: quickTime,
    });
    navigate(`/book?${params.toString()}`);
  };

  const activeSlide = HERO_SLIDES[slideIdx];
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div>
      {/* 1. FULL-SCREEN HERO SLIDESHOW + FLOATING BOOKING BAR */}
      <section className="relative min-h-[640px] lg:min-h-[760px] flex flex-col justify-end pb-10 pt-24 overflow-hidden bg-[#2B1B17]">
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SafeImage
              src={slide.image}
              alt={slide.imageAlt}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A100D]/90 via-[#1A100D]/40 to-[#1A100D]/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A100D]/75 via-[#1A100D]/35 to-transparent" />
          </div>
        ))}

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-5 text-[#FBF4EE]">
            <p className="text-xs sm:text-sm tracking-[0.14em] uppercase text-[#EFD9C3] font-medium">
              {activeSlide.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
              {activeSlide.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#FBF4EE]/90 leading-relaxed max-w-xl">
              {activeSlide.subtext}
            </p>

            {/* Primary CTA + Slide Controls */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/book"
                className="px-7 py-3.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors shadow-lg whitespace-nowrap"
              >
                Book Appointment
              </Link>
              <Link
                to="/services"
                className="px-6 py-3.5 rounded-full bg-[#FBF4EE]/15 hover:bg-[#FBF4EE]/25 text-[#FBF4EE] border border-[#FBF4EE]/30 text-sm font-medium backdrop-blur-sm transition-colors whitespace-nowrap"
              >
                Explore Services
              </Link>
              <button
                type="button"
                onClick={openDiscountModal}
                className="text-sm text-[#EFD9C3] hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                New Guest 15% Off
              </button>
            </div>

            {/* Trust Strip (Unboxed clean text) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-[#EFD9C3]/95">
              {TRUST_POINTS.map((point, idx) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true" className="text-[#EFD9C3]/50">·</span>}
                  <span>{point}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Slide Navigation Dots */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show hero slide ${idx + 1}: ${s.headline}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-8 bg-[#C2185B]' : 'w-2.5 bg-[#FBF4EE]/45 hover:bg-[#FBF4EE]/75'
                  }`}
                />
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full bg-[#FBF4EE]/15 hover:bg-[#FBF4EE]/30 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full bg-[#FBF4EE]/15 hover:bg-[#FBF4EE]/30 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Floating Quick-Booking Bar */}
          <form
            onSubmit={handleQuickBooking}
            className="bg-[#FBF4EE] text-[#2F2421] rounded-[14px] p-4 sm:p-5 shadow-2xl border border-[#2B1B17]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-end"
          >
            <div>
              <label htmlFor="quick-service" className="block text-xs font-medium text-[#7C6D68] mb-1">
                Select Service
              </label>
              <select
                id="quick-service"
                value={quickService}
                onChange={(e) => setQuickService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/15 text-sm text-[#2B1B17]"
              >
                {SERVICES_MENU.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.name} (${srv.priceUsd})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quick-date" className="block text-xs font-medium text-[#7C6D68] mb-1">
                Preferred Date
              </label>
              <input
                id="quick-date"
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/15 text-sm text-[#2B1B17]"
              />
            </div>

            <div>
              <label htmlFor="quick-time" className="block text-xs font-medium text-[#7C6D68] mb-1">
                Preferred Time
              </label>
              <select
                id="quick-time"
                value={quickTime}
                onChange={(e) => setQuickTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/15 text-sm text-[#2B1B17]"
              >
                {['9:00 AM', '10:30 AM', '1:00 PM', '2:15 PM', '3:30 PM', '5:30 PM'].map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Check Availability
            </button>
          </form>
        </div>
      </section>

      {/* 2. WELCOME SECTION WITH FOUNDER PORTRAIT */}
      <section className="py-16 lg:py-24 bg-[#FBF4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative max-w-md mx-auto">
              <div className="mask-arch overflow-hidden shadow-xl border border-[#2B1B17]/10 aspect-[3/4] bg-[#F1E4D8]">
                <SafeImage
                  src={GENERATED_IMAGES.founderPortrait}
                  alt="Elena Vance, Founder and Master Colorist at Aurora Beauty Studio"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="font-script text-3xl text-[#C2185B]">Elena Vance</p>
                <p className="text-xs text-[#7C6D68] tracking-wide uppercase">
                  Founder &amp; Master Colorist · License #{BRAND_CONFIG.licenseNumber}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Welcome to {BRAND_CONFIG.name}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2B1B17] leading-tight">
              Effortless Beauty Craft in the Heart of {BRAND_CONFIG.cityState}.
            </h2>
            <p className="text-base text-[#2F2421] leading-relaxed">
              We designed our studio to feel nothing like a rushed, noisy salon. Step inside warm limestone arches, sunlit mirrors, and personalized artistry across hair color, structured nails, clinical facials, and luxury bridal styling.
            </p>
            <p className="text-base text-[#7C6D68] leading-relaxed">
              Serving {BRAND_CONFIG.serviceArea}, every appointment begins with an unhurried consultation and cruelty-free formulas tailored to your hair texture, skin barrier, and personal calendar.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/about"
                className="px-6 py-3 rounded-full bg-[#2B1B17] hover:bg-[#1A100D] text-[#FBF4EE] text-sm font-medium transition-colors"
              >
                Read Our Story
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2185B] hover:text-[#A0144A]"
              >
                <span>Meet All Artists</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW GRID */}
      <section className="py-16 lg:py-24 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                Curated Menu
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
                Full-Service Salon &amp; Bridal Offerings
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium self-start md:self-auto transition-colors whitespace-nowrap"
            >
              <span>Full Price Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HOME_SERVICES_OVERVIEW.map((item, idx) => (
              <Link
                key={item.title}
                to={`/services?category=${encodeURIComponent(item.category)}`}
                className="group rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#7C6D68] tabular-nums">
                    <span>{String(idx + 1).padStart(2, '0')}.</span>
                    <span className="font-medium text-[#2B1B17]">From {item.startingAt}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#2B1B17] group-hover:text-[#C2185B] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#7C6D68] leading-relaxed">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C2185B] mt-4">
                  View Pricing <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED TRANSFORMATIONS (BEFORE / AFTER) */}
      <section className="py-16 lg:py-24 bg-[#FBF4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                Real Studio Results
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
                Featured Transformations
              </h2>
            </div>
            <Link
              to="/gallery"
              className="text-sm font-medium text-[#2B1B17] hover:text-[#C2185B] underline underline-offset-4"
            >
              Explore All Before &amp; Afters
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_TRANSFORMATIONS.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="rounded-[14px] bg-white/65 border border-[#2B1B17]/10 p-4 space-y-4"
              >
                <BeforeAfterSlider
                  title={item.title}
                  beforeImage={item.beforeImage}
                  afterImage={item.afterImage}
                  beforeFilterCss={item.beforeFilterCss}
                />
                <div className="space-y-1.5">
                  <div className="text-xs text-[#7C6D68] flex items-center gap-2">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.stylist}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#2B1B17]">{item.title}</h3>
                  <p className="text-sm text-[#7C6D68]">{item.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET THE STYLISTS PREVIEW */}
      <section className="py-16 lg:py-24 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                Licensed Artisans
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
                Meet Our Lead Stylists &amp; Artists
              </h2>
            </div>
            <Link
              to="/team"
              className="text-sm font-medium text-[#2B1B17] hover:text-[#C2185B] underline underline-offset-4"
            >
              View Full Team Bios
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STYLISTS.map((stylist) => (
              <div
                key={stylist.id}
                className="rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[3/4] overflow-hidden bg-[#EFD9C3]/40">
                    <SafeImage
                      src={stylist.image}
                      alt={`${stylist.name}, ${stylist.role}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs text-[#7C6D68]">
                      {stylist.experienceYears} yrs exp · {stylist.license}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#2B1B17]">
                      {stylist.name}
                    </h3>
                    <p className="text-xs font-medium text-[#C2185B]">{stylist.role}</p>
                    <p className="text-xs text-[#7C6D68] leading-relaxed">
                      {stylist.specialties.join(' · ')}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center gap-2">
                  <Link
                    to={`/team/${stylist.slug}`}
                    className="flex-1 text-center py-2 px-3 rounded-full border border-[#2B1B17]/20 text-xs font-medium text-[#2B1B17] hover:bg-[#F1E4D8] transition-colors"
                  >
                    Bio &amp; Work
                  </Link>
                  <Link
                    to={`/book?stylist=${encodeURIComponent(stylist.id)}`}
                    className="flex-1 text-center py-2 px-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs font-medium transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. POPULAR PACKAGES PREVIEW + BRANDS WE LOVE */}
      <section className="py-16 lg:py-24 bg-[#FBF4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                  Bundled Value
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
                  Popular Studio &amp; Bridal Packages
                </h2>
              </div>
              <Link
                to="/packages"
                className="text-sm font-medium text-[#2B1B17] hover:text-[#C2185B] underline underline-offset-4"
              >
                Compare Packages &amp; Memberships
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`rounded-[14px] p-7 border flex flex-col justify-between ${
                    pkg.featured
                      ? 'bg-[#2B1B17] text-[#FBF4EE] border-[#2B1B17]'
                      : 'bg-[#F1E4D8]/65 text-[#2F2421] border-[#2B1B17]/10'
                  }`}
                >
                  <div className="space-y-4">
                    <p
                      className={`text-xs font-medium ${
                        pkg.featured ? 'text-[#EFD9C3]' : 'text-[#C2185B]'
                      }`}
                    >
                      {pkg.savingsText}
                    </p>
                    <h3 className="font-display text-2xl font-semibold">{pkg.name}</h3>
                    <p className={`text-sm ${pkg.featured ? 'text-[#FBF4EE]/80' : 'text-[#7C6D68]'}`}>
                      {pkg.subtitle}
                    </p>
                    <div className="font-display text-3xl font-semibold tabular-nums pt-1">
                      ${pkg.priceUsd}
                    </div>
                    <ul className="space-y-2.5 pt-2 text-sm">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              pkg.featured ? 'text-[#EFD9C3]' : 'text-[#C2185B]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <Link
                      to="/book"
                      className="block w-full text-center py-3 px-6 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors"
                    >
                      Reserve Package
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Products We Love (Clean Brand Typography Display) */}
          <div className="pt-8 border-t border-[#2B1B17]/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-xs tracking-[0.16em] uppercase text-[#7C6D68] font-medium">
                Cruelty-Free Backbar &amp; Retail Partners
              </p>
              <Link to="/shop" className="text-xs font-medium text-[#C2185B] hover:underline">
                Browse Studio Shop &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {PARTNER_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="rounded-[14px] bg-[#F1E4D8]/60 border border-[#2B1B17]/10 py-5 px-4 text-center"
                >
                  <p className="font-display text-lg font-semibold text-[#2B1B17]">{brand.name}</p>
                  <p className="text-[11px] text-[#7C6D68] mt-0.5">{brand.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US + ANIMATED COUNTERS */}
      <section className="py-16 lg:py-24 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              The Aurora Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
              Why Guests Trust Us With Their Biggest Moments
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_US.map((reason, idx) => (
              <div
                key={reason.title}
                className="rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 p-6 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-full bg-[#E8DDF5] text-[#2B1B17] flex items-center justify-center">
                  {idx === 2 ? (
                    <ShieldCheck className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="font-display text-xl font-semibold text-[#2B1B17]">{reason.title}</h3>
                <p className="text-sm text-[#7C6D68] leading-relaxed">{reason.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT_COUNTERS.map((counter) => (
              <AnimatedCounter
                key={counter.label}
                target={counter.target}
                suffix={counter.suffix}
                label={counter.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS SLIDER & PLATFORM BADGES */}
      <section className="py-16 lg:py-24 bg-[#FBF4EE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-center">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Verified Client Love
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1B17]">
              Five-Star Experiences Across Austin
            </h2>
          </div>

          <div className="rounded-[14px] bg-[#F1E4D8]/65 border border-[#2B1B17]/10 p-8 sm:p-10 space-y-5">
            <div className="flex items-center justify-center gap-1 text-[#C2185B]" aria-label="5 out of 5 stars">
              {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#C2185B]" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="font-display text-xl sm:text-2xl text-[#2B1B17] leading-relaxed">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>
            <div className="text-sm text-[#7C6D68]">
              <span className="font-semibold text-[#2B1B17]">{activeTestimonial.clientName}</span>
              <span aria-hidden="true"> · </span>
              <span>{activeTestimonial.service}</span>
              <span aria-hidden="true"> · </span>
              <span>{activeTestimonial.platform} Review</span>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#2B1B17]/20 hover:bg-[#FBF4EE] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-[#2B1B17]/20 hover:bg-[#FBF4EE] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#2B1B17]">
            <span className="px-4 py-2 rounded-[14px] bg-[#E8DDF5]/60 font-medium">
              Google 5.0 ★ (410+ Reviews)
            </span>
            <span className="px-4 py-2 rounded-[14px] bg-[#EFD9C3]/70 font-medium">
              Yelp 4.9 ★ Austin Favorite
            </span>
            <span className="px-4 py-2 rounded-[14px] bg-[#E8DDF5]/60 font-medium">
              The Knot Best of Weddings
            </span>
            <Link to="/reviews" className="text-sm font-medium text-[#C2185B] hover:underline">
              Read All Reviews &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM GRID & LATEST BLOG POSTS */}
      <section className="py-16 lg:py-24 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Instagram Strip */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                  Daily Studio Feed
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#2B1B17]">
                  Follow {BRAND_CONFIG.instagramHandle}
                </h2>
              </div>
              <a
                href={BRAND_CONFIG.socialLinks[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2B1B17] hover:text-[#C2185B]"
              >
                <Instagram className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                <span>Open Instagram</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {IG_GALLERY.map((post, idx) => (
                <a
                  key={idx}
                  href={BRAND_CONFIG.socialLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden rounded-[14px] bg-[#FBF4EE]"
                >
                  <SafeImage
                    src={post.img}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1A100D]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-xs text-white leading-snug">{post.caption}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Latest Journal Posts */}
          <div className="space-y-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                  Beauty Journal
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#2B1B17]">
                  Latest Tips &amp; Bridal Prep Guides
                </h2>
              </div>
              <Link to="/blog" className="text-sm font-medium text-[#C2185B] hover:underline">
                All Articles &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="text-xs text-[#7C6D68]">
                        {post.category} · {post.readTime}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#2B1B17] group-hover:text-[#C2185B] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#7C6D68]">{post.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C2185B] pt-3">
                      Read Article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="py-16 lg:py-20 bg-[#2B1B17] text-[#FBF4EE] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
          <p className="font-script text-3xl text-[#EFD9C3]">Ready When You Are</p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            Your Best Look Starts Here
          </h2>
          <p className="text-base text-[#FBF4EE]/85">
            Reserve your chair in South Austin or inquire about on-location bridal hair and makeup across Central Texas.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/book"
              className="px-8 py-3.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors"
            >
              Book Your Appointment
            </Link>
            <Link
              to="/tools"
              className="px-7 py-3.5 rounded-full border border-[#EFD9C3]/40 hover:bg-[#FBF4EE]/10 text-[#FBF4EE] text-sm font-medium transition-colors"
            >
              Take the Beauty Style Quiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
