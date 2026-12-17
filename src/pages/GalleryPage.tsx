import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { GALLERY_TRANSFORMATIONS, GalleryCategory } from '../data/salonData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSalon } from '../context/SalonContext';

const CATEGORIES: ('All' | 'Favorites' | GalleryCategory)[] = [
  'All',
  'Favorites',
  'Hair Color',
  'Cuts',
  'Nails',
  'Skin',
  'Lashes',
  'Makeup',
];

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Favorites' | GalleryCategory>('All');
  const { favoriteGalleryIds, toggleFavoriteGallery } = useSalon();

  const filteredItems = GALLERY_TRANSFORMATIONS.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Favorites') return favoriteGalleryIds.includes(item.id);
    return item.category === activeFilter;
  });

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Transformations Gallery' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Interactive Comparison
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Before &amp; After Transformations
            </h1>
            <p className="text-base text-[#7C6D68]">
              Drag the slider across each look to compare the transformation, and save favorites to bring to your consultation.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Transformation Filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              aria-pressed={activeFilter === cat}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeFilter === cat
                  ? 'bg-[#2B1B17] text-[#FBF4EE]'
                  : 'bg-[#F1E4D8] text-[#2F2421] hover:bg-[#EFD9C3]'
              }`}
            >
              {cat === 'Favorites' ? `Saved Favorites (${favoriteGalleryIds.length})` : cat}
            </button>
          ))}
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-[14px] bg-[#F1E4D8] p-10 text-center space-y-3">
            <p className="font-display text-2xl text-[#2B1B17]">No Saved Transformations Yet</p>
            <p className="text-sm text-[#7C6D68]">
              Tap the heart button on any look to save inspiration for your next appointment.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="px-6 py-2.5 rounded-full bg-[#C2185B] text-white text-sm font-medium cursor-pointer"
            >
              View All Transformations
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isFav = favoriteGalleryIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-4 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <BeforeAfterSlider
                      title={item.title}
                      beforeImage={item.beforeImage}
                      afterImage={item.afterImage}
                      beforeFilterCss={item.beforeFilterCss}
                    />
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#7C6D68]">
                          {item.category} · {item.stylist} · {item.duration}
                        </p>
                        <h2 className="font-display text-xl font-semibold text-[#2B1B17] mt-1">
                          {item.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavoriteGallery(item.id)}
                        aria-label={isFav ? `Remove ${item.title} from favorites` : `Save ${item.title} to favorites`}
                        aria-pressed={isFav}
                        className={`p-2 rounded-full border shrink-0 cursor-pointer transition-colors ${
                          isFav
                            ? 'bg-[#E8DDF5] border-[#C2185B]/40 text-[#C2185B]'
                            : 'border-[#2B1B17]/15 text-[#7C6D68] hover:text-[#2B1B17]'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-[#C2185B]' : ''}`} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-sm text-[#7C6D68] leading-relaxed">{item.notes}</p>
                  </div>

                  <Link
                    to="/book"
                    className="block w-full text-center py-2.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    Book Similar Look
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
