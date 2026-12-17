import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, Clock, Sparkles } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES_MENU,
  SERVICE_ADDONS,
  REQUIRED_NOTICES,
  ServiceCategory,
} from '../data/salonData';
import { formatDuration } from '../utils/salonLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSalon } from '../context/SalonContext';

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCatParam = searchParams.get('category') as ServiceCategory | null;
  const [activeTab, setActiveTab] = useState<ServiceCategory>(
    initialCatParam && SERVICE_CATEGORIES.includes(initialCatParam) ? initialCatParam : 'Hair'
  );
  const { favoriteServiceIds, toggleFavoriteService } = useSalon();

  useEffect(() => {
    const param = searchParams.get('category') as ServiceCategory | null;
    if (param && SERVICE_CATEGORIES.includes(param)) {
      setActiveTab(param);
    }
  }, [searchParams]);

  const handleSelectTab = (cat: ServiceCategory) => {
    setActiveTab(cat);
    setSearchParams({ category: cat });
  };

  const visibleServices = SERVICES_MENU.filter((s) => s.category === activeTab);
  const visibleAddons = SERVICE_ADDONS.filter((a) => a.appliesTo.includes(activeTab));

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Services & Price Menu' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Transparent USD Menu
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Services &amp; Starting Prices
            </h1>
            <p className="text-base text-[#7C6D68]">
              Every reservation includes a personalized consultation, complimentary herbal tea or espresso, and cruelty-free studio formulas.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="flex flex-wrap gap-2 p-1.5 rounded-[14px] bg-[#F1E4D8] w-fit"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeTab === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTab(category)}
                className={`px-5 py-2.5 rounded-[10px] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#2B1B17] text-[#FBF4EE] shadow-sm'
                    : 'text-[#2F2421] hover:bg-[#FBF4EE]/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleServices.map((service) => {
            const isFav = favoriteServiceIds.includes(service.id);
            return (
              <div
                key={service.id}
                className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-[#7C6D68] flex items-center gap-2 mb-1">
                        <span>{service.category}</span>
                        {service.popular && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#C2185B] font-medium">Guest Favorite</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                        {service.name}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavoriteService(service.id)}
                      aria-label={isFav ? `Remove ${service.name} from favorites` : `Save ${service.name} to favorites`}
                      aria-pressed={isFav}
                      className={`p-2 rounded-full border transition-colors cursor-pointer shrink-0 ${
                        isFav
                          ? 'bg-[#E8DDF5] border-[#C2185B]/40 text-[#C2185B]'
                          : 'border-[#2B1B17]/15 text-[#7C6D68] hover:text-[#2B1B17]'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-[#C2185B]' : ''}`} aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-sm text-[#7C6D68] leading-relaxed">{service.description}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#2B1B17]/10">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-semibold text-[#2B1B17] text-lg tabular-nums">
                      From ${service.priceUsd}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#7C6D68] tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {formatDuration(service.durationMins)}
                    </span>
                  </div>

                  <Link
                    to={`/book?service=${encodeURIComponent(service.id)}`}
                    className="px-5 py-2 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    Book This Service
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add-ons Section */}
        {visibleAddons.length > 0 && (
          <div className="rounded-[14px] bg-[#F1E4D8] border border-[#2B1B17]/10 p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#2B1B17] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
              <span>Recommended {activeTab} Add-Ons</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleAddons.map((addon) => (
                <div
                  key={addon.id}
                  className="rounded-[14px] bg-[#FBF4EE] p-4 border border-[#2B1B17]/10 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-medium text-sm text-[#2B1B17]">{addon.name}</p>
                    <p className="text-xs text-[#7C6D68] tabular-nums">
                      +{addon.durationMins} min
                    </p>
                  </div>
                  <span className="font-semibold text-sm text-[#2B1B17] tabular-nums">
                    +${addon.priceUsd}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Policy Notice Strip */}
        <div className="rounded-[14px] bg-[#E8DDF5]/50 border border-[#2B1B17]/10 p-5 text-xs sm:text-sm text-[#2F2421] space-y-1.5">
          <p>{REQUIRED_NOTICES.allergyNotice}</p>
          <p className="text-[#7C6D68]">{REQUIRED_NOTICES.cancellationNotice}</p>
        </div>
      </div>
    </div>
  );
}
