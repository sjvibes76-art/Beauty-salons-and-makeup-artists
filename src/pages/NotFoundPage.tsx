import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-[#E8DDF5] mx-auto flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-[#C2185B]" aria-hidden="true" />
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#C2185B] font-medium">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
          This Chair Is Empty
        </h1>
        <p className="text-base text-[#7C6D68]">
          The page you are looking for may have moved or been renamed. Let us guide you back to our services or booking calendar.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-[#2B1B17] hover:bg-[#1A100D] text-[#FBF4EE] text-sm font-medium"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="px-6 py-3 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-medium hover:bg-[#F1E4D8]"
          >
            View Services
          </Link>
          <Link
            to="/book"
            className="px-6 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
