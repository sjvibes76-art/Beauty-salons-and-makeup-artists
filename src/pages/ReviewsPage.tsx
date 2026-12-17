import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { TESTIMONIALS, GENERATED_IMAGES } from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';

const CLIENT_PHOTOS = [
  GENERATED_IMAGES.hairTransformation,
  GENERATED_IMAGES.bridalGlam,
  GENERATED_IMAGES.nailsSkincare,
  GENERATED_IMAGES.salonInterior,
];

export function ReviewsPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Client Reviews' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              640+ Verified Five-Star Ratings
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Guest Stories &amp; Reviews
            </h1>
            <p className="text-base text-[#7C6D68]">
              Real feedback from hair, skin, nail, and bridal clients across Austin and Central Texas.
            </p>
          </div>
        </div>

        {/* Platform Badges */}
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="px-4 py-2 rounded-[14px] bg-[#E8DDF5]/70 font-medium text-[#2B1B17]">
            Google Reviews · 5.0 ★ (410+)
          </span>
          <span className="px-4 py-2 rounded-[14px] bg-[#EFD9C3]/75 font-medium text-[#2B1B17]">
            Yelp Austin · 4.9 ★ (150+)
          </span>
          <span className="px-4 py-2 rounded-[14px] bg-[#E8DDF5]/70 font-medium text-[#2B1B17]">
            The Knot · Best of Weddings
          </span>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((rev, idx) => (
            <article
              key={rev.id}
              className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C2185B]" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C2185B]" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs text-[#7C6D68]">{rev.platform}</span>
                </div>

                <blockquote className="text-base text-[#2F2421] leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#2B1B17]/10 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-[#F1E4D8]">
                  <SafeImage
                    src={CLIENT_PHOTOS[idx % CLIENT_PHOTOS.length]}
                    alt={`${rev.clientName} look`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2B1B17]">{rev.clientName}</p>
                  <p className="text-xs text-[#7C6D68]">
                    {rev.service} · {rev.outcome}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            to="/book"
            className="inline-block px-8 py-3.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium"
          >
            Experience Aurora for Yourself
          </Link>
        </div>
      </div>
    </div>
  );
}
