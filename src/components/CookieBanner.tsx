import { Link } from 'react-router-dom';
import { useSalon } from '../context/SalonContext';

export function CookieBanner() {
  const { cookieStatus, setCookieStatus } = useSalon();

  if (cookieStatus !== 'pending') return null;

  return (
    <aside
      aria-label="Cookie Preferences"
      className="bg-[#2B1B17] text-[#FBF4EE] border-b border-[#FBF4EE]/15 px-4 py-2.5 no-print"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
        <p className="text-xs text-[#FBF4EE]/90 leading-snug">
          We use essential session preferences to remember your favorites and booking progress. Review our{' '}
          <Link to="/legal#privacy" className="underline text-[#EFD9C3] hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCookieStatus('accepted')}
            className="px-4 py-1 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => setCookieStatus('declined')}
            className="px-4 py-1 rounded-full border border-[#FBF4EE]/25 hover:bg-[#FBF4EE]/10 text-[#FBF4EE] text-xs font-medium transition-colors cursor-pointer"
          >
            Decline
          </button>
        </div>
      </div>
    </aside>
  );
}
