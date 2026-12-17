import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Sparkles } from 'lucide-react';
import { BRAND_CONFIG, GENERATED_IMAGES } from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';

const CERTIFICATIONS = [
  'Texas Department of Licensing & Regulation (TDLR) Approved Facility',
  'Barbicide & Hospital-Grade Autoclave Sterilization Certified',
  'Olaplex & Bio Sculpture Certified Salon Partner',
  'Cruelty-Free & Low-Tox Clean Studio Pledge',
];

const AWARDS = [
  { year: '2026', title: 'Austin Chronicle Best Boutique Salon Finalist' },
  { year: '2025', title: 'The Knot Best of Weddings — Bridal Hair & Makeup' },
  { year: '2025', title: 'Yelp People Love Us — 4.9★ Guest Experience' },
];

export function AboutPage() {
  return (
    <div className="py-12 lg:py-16 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Our Story &amp; Philosophy
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Built for Unhurried Craft and Warm Confidence
            </h1>
            <p className="text-base text-[#2F2421] leading-relaxed">
              Founded in {BRAND_CONFIG.cityState} by Master Colorist Elena Vance, {BRAND_CONFIG.name} was created to replace rushed assembly-line salon visits with thoughtful, restorative artistry.
            </p>
            <p className="text-base text-[#7C6D68] leading-relaxed">
              Whether you are visiting for a 45-minute blowout, corrective dimensional balayage, barrier-focused skincare, or your wedding morning, we believe luxury beauty should feel welcoming, transparent, and deeply hygienic.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium"
              >
                Book Your Visit
              </Link>
              <Link
                to="/team"
                className="px-6 py-3 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-medium hover:bg-[#F1E4D8]"
              >
                Meet Our Artists
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-[14px] overflow-hidden shadow-lg border border-[#2B1B17]/10">
              <SafeImage
                src={GENERATED_IMAGES.salonInterior}
                alt="Inside Aurora Beauty Studio on South Congress Avenue"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hygiene & Sanitation + Awards */}
      <section className="py-14 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[14px] bg-[#FBF4EE] p-7 border border-[#2B1B17]/10 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B1B17] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
              <span>Hygiene &amp; Sanitation Standards</span>
            </h2>
            <p className="text-sm text-[#7C6D68] leading-relaxed">
              Your safety is non-negotiable. Every metal cuticle pusher, shear, and tweezer undergoes medical-grade ultrasonic cleaning and autoclave sterilization. Porous nail files and mascara wands are strictly single-use, and makeup artists sanitize every brush and stainless palette between guests.
            </p>
            <ul className="space-y-2 text-sm text-[#2F2421]">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#C2185B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#7C6D68] pt-2">
              Active Studio License #{BRAND_CONFIG.licenseNumber} · {BRAND_CONFIG.insuranceNote}
            </p>
          </div>

          <div className="rounded-[14px] bg-[#FBF4EE] p-7 border border-[#2B1B17]/10 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B1B17] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
              <span>Recognition &amp; Behind the Scenes</span>
            </h2>
            <div className="space-y-3">
              {AWARDS.map((aw) => (
                <div
                  key={aw.title}
                  className="p-3.5 rounded-[14px] bg-[#F1E4D8]/60 flex items-center justify-between gap-3 text-sm"
                >
                  <span className="font-medium text-[#2B1B17]">{aw.title}</span>
                  <span className="text-xs text-[#C2185B] font-semibold tabular-nums">{aw.year}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="aspect-[4/3] rounded-[14px] overflow-hidden">
                <SafeImage src={GENERATED_IMAGES.makeupKit} alt="Sanitized studio makeup kit" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] rounded-[14px] overflow-hidden">
                <SafeImage src={GENERATED_IMAGES.nailsSkincare} alt="Clean skincare & nail bar setup" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
