import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Calendar, Phone, MessageSquare } from 'lucide-react';
import { BRAND_CONFIG } from '../data/salonData';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();
  const isBookingPage = location.pathname === '/book';

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Floating Controls (appear after scrolling past hero) */}
      {showTop && (
        <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3 no-print">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#2B1B17] hover:bg-[#1A100D] text-[#FBF4EE] shadow-lg flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
          {!isBookingPage && (
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          )}
        </div>
      )}

      {/* Mobile Compact Sticky Quick-Bar (<= 48px height to respect mobile sticky budget) */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-30 no-print">
        <div className="bg-[#2B1B17]/95 backdrop-blur-md text-[#FBF4EE] rounded-full px-3 py-1.5 shadow-xl flex items-center justify-between gap-2 border border-[#FBF4EE]/15">
          <div className="flex items-center gap-1">
            <a
              href={BRAND_CONFIG.phoneHref}
              aria-label="Call studio"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium hover:bg-[#FBF4EE]/10"
            >
              <Phone className="w-3.5 h-3.5 text-[#EFD9C3]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={BRAND_CONFIG.smsHref}
              aria-label="Text studio"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium hover:bg-[#FBF4EE]/10"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#EFD9C3]" aria-hidden="true" />
              <span>Text</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            {showTop && (
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="w-8 h-8 rounded-full bg-[#FBF4EE]/15 flex items-center justify-center text-[#FBF4EE]"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            {!isBookingPage && (
              <Link
                to="/book"
                className="px-4 py-1.5 rounded-full bg-[#C2185B] text-white text-xs font-medium whitespace-nowrap"
              >
                Book Now
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
