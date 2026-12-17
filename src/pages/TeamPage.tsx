import { Link, useParams } from 'react-router-dom';
import { Award, ArrowLeft } from 'lucide-react';
import { STYLISTS } from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function TeamPage() {
  const { slug } = useParams<{ slug?: string }>();
  const activeStylist = slug ? STYLISTS.find((s) => s.slug === slug) : null;

  if (slug && activeStylist) {
    return (
      <div className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Breadcrumbs items={[{ label: 'Team', to: '/team' }, { label: activeStylist.name }]} />

          <Link
            to="/team"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C6D68] hover:text-[#2B1B17]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Stylists &amp; Artists</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="mask-arch overflow-hidden aspect-[3/4] bg-[#F1E4D8] border border-[#2B1B17]/10 shadow-md">
                <SafeImage
                  src={activeStylist.image}
                  alt={activeStylist.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#C2185B] font-medium">
                  {activeStylist.role}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17] mt-1">
                  {activeStylist.name}
                </h1>
                <p className="text-sm text-[#7C6D68] mt-2">
                  {activeStylist.experienceYears} Years Experience · License #{activeStylist.license}
                </p>
              </div>

              <p className="text-base text-[#2F2421] leading-relaxed">{activeStylist.bio}</p>

              <blockquote className="rounded-[14px] bg-[#F1E4D8] p-5 font-display text-xl text-[#2B1B17]">
                &ldquo;{activeStylist.philosophy}&rdquo;
              </blockquote>

              <div className="space-y-2">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-[#2B1B17]">
                  Specialties
                </h2>
                <div className="flex flex-wrap gap-3 text-sm text-[#2F2421]">
                  {activeStylist.specialties.map((spec, idx) => (
                    <span key={spec} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span aria-hidden="true" className="text-[#7C6D68]">·</span>}
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/book?stylist=${encodeURIComponent(activeStylist.id)}`}
                  className="px-7 py-3.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors"
                >
                  Book with {activeStylist.name}
                </Link>
                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-medium hover:bg-[#F1E4D8]"
                >
                  View Services
                </Link>
              </div>

              {/* Portfolio Samples */}
              <div className="pt-6 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                  Signature Work by {activeStylist.name.split(' ')[0]}
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {activeStylist.portfolioSamples.map((img, i) => (
                    <div key={i} className="aspect-square rounded-[14px] overflow-hidden bg-[#F1E4D8]">
                      <SafeImage
                        src={img}
                        alt={`${activeStylist.name} portfolio work ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Stylists & Team' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Licensed &amp; Insured Professionals
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Meet the Studio Team
            </h1>
            <p className="text-base text-[#7C6D68]">
              Select any artist to view their full biography, state license, and signature portfolio, or book directly in their chair.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STYLISTS.map((stylist) => (
            <article
              key={stylist.id}
              className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto bg-[#F1E4D8]">
                <SafeImage
                  src={stylist.image}
                  alt={stylist.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#7C6D68]">
                    <Award className="w-3.5 h-3.5 text-[#C2185B]" aria-hidden="true" />
                    <span>
                      {stylist.experienceYears} yrs exp · {stylist.license}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                    {stylist.name}
                  </h2>
                  <p className="text-xs font-medium text-[#C2185B]">{stylist.role}</p>
                  <p className="text-sm text-[#7C6D68] leading-relaxed">{stylist.bio}</p>
                  <p className="text-xs text-[#2B1B17] font-medium pt-1">
                    {stylist.specialties.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    to={`/team/${stylist.slug}`}
                    className="px-4 py-2 rounded-full border border-[#2B1B17]/20 text-xs font-medium text-[#2B1B17] hover:bg-[#F1E4D8]"
                  >
                    Full Bio &amp; Portfolio
                  </Link>
                  <Link
                    to={`/book?stylist=${encodeURIComponent(stylist.id)}`}
                    className="px-5 py-2 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs font-medium"
                  >
                    Book with {stylist.name.split(' ')[0]}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
