import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  PortfolioFilter,
  PortfolioItem,
  GENERATED_IMAGES,
} from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';

const FILTERS: PortfolioFilter[] = [
  'All',
  'Bridal',
  'Glam',
  'Natural',
  'Editorial',
  'Special Effects',
  'Mature Skin',
];

const REELS = [
  {
    title: '60-Second Dewy Bridal Skin Prep',
    duration: '0:58',
    artist: 'Camille Laurent',
    cover: GENERATED_IMAGES.bridalGlam,
    notes: 'Barrier serum layering, cream contour melt, and zero-flashback setting.',
  },
  {
    title: 'Soft Caramel Money-Piece Balayage',
    duration: '1:14',
    artist: 'Elena Vance',
    cover: GENERATED_IMAGES.hairTransformation,
    notes: 'Open-air clay painting and warm champagne glaze under natural daylight.',
  },
  {
    title: 'Inside Our Sanitized Pro Makeup Kit',
    duration: '0:46',
    artist: 'Camille Laurent',
    cover: GENERATED_IMAGES.makeupKit,
    notes: 'Stainless steel palettes, single-use wands, and custom brush hygiene.',
  },
];

export function PortfolioPage() {
  const [filter, setFilter] = useState<PortfolioFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [activeReelIdx, setActiveReelIdx] = useState<number | null>(null);

  const visibleItems =
    filter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="py-12 lg:py-16 space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Breadcrumbs items={[{ label: 'Makeup Artist Portfolio' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Editorial &amp; Bridal Artistry
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Makeup Artist Portfolio
            </h1>
            <p className="text-base text-[#7C6D68]">
              Filter by look style and select any portrait to inspect skin finish notes and studio products used.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Portfolio Categories">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#2B1B17] text-[#FBF4EE]'
                  : 'bg-[#F1E4D8] text-[#2F2421] hover:bg-[#EFD9C3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style Responsive Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="break-inside-avoid rounded-[14px] bg-white/80 border border-[#2B1B17]/10 overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="w-full text-left group cursor-pointer block"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div className={`${idx % 2 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'} overflow-hidden bg-[#F1E4D8]`}>
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs text-[#7C6D68]">
                    {item.category} · {item.artist}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#2B1B17] group-hover:text-[#C2185B] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#7C6D68]">{item.skinFocus}</p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Video Reel Section */}
      <section className="py-14 bg-[#F1E4D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
                Behind the Brush
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#2B1B17]">
                Studio Beauty Reels
              </h2>
            </div>
            <Link
              to="/book?service=makeup-event-glam"
              className="px-6 py-2.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium self-start sm:self-auto"
            >
              Book Makeup Artistry
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REELS.map((reel, idx) => (
              <div
                key={reel.title}
                className="rounded-[14px] bg-[#FBF4EE] border border-[#2B1B17]/10 overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-[#2B1B17]">
                  <SafeImage
                    src={reel.cover}
                    alt={reel.title}
                    className="w-full h-full object-cover opacity-85"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveReelIdx(activeReelIdx === idx ? null : idx)}
                    aria-label={`Preview reel ${reel.title}`}
                    className="absolute inset-0 flex items-center justify-center bg-[#1A100D]/25 hover:bg-[#1A100D]/40 transition-colors cursor-pointer"
                  >
                    <span className="w-12 h-12 rounded-full bg-[#C2185B] text-white flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                    </span>
                  </button>
                  <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-[#2B1B17]/80 text-[#FBF4EE] text-xs tabular-nums">
                    {reel.duration}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs text-[#7C6D68]">{reel.artist}</p>
                  <h3 className="font-display text-lg font-semibold text-[#2B1B17]">{reel.title}</h3>
                  <p className="text-xs text-[#7C6D68]">
                    {activeReelIdx === idx
                      ? `Now previewing breakdown: ${reel.notes}`
                      : reel.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] bg-[#1A100D]/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-[14px] bg-[#FBF4EE] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FBF4EE]/90 text-[#2B1B17] flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="aspect-[3/4] bg-[#F1E4D8]">
                <SafeImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#C2185B] font-medium">
                    {lightboxItem.category}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                    {lightboxItem.title}
                  </h2>
                  <p className="text-sm text-[#7C6D68]">Artist: {lightboxItem.artist}</p>
                  <div className="pt-2 space-y-2 text-sm text-[#2F2421]">
                    <p>
                      <strong className="text-[#2B1B17]">Finish &amp; Skin Focus:</strong>{' '}
                      {lightboxItem.skinFocus}
                    </p>
                    <p>
                      <strong className="text-[#2B1B17]">Key Studio Products:</strong>{' '}
                      {lightboxItem.keyProducts}
                    </p>
                  </div>
                </div>
                <Link
                  to="/book?service=makeup-event-glam"
                  onClick={() => setLightboxItem(null)}
                  className="block w-full text-center py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium"
                >
                  Book This Look
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
