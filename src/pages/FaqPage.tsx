import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, REQUIRED_NOTICES } from '../data/salonData';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'FAQ' }]} />
          <div className="space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Policies &amp; Prep
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Frequently Asked Questions
            </h1>
            <p className="text-base text-[#7C6D68]">
              Everything you need to know about booking deposits, patch tests, bridal trials, sanitation, and arrival prep.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F1E4D8]/40 transition-colors"
                >
                  <div>
                    <span className="text-xs text-[#C2185B] font-medium block mb-0.5">
                      {item.category}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-medium text-[#2B1B17]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#2B1B17] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#2F2421] leading-relaxed border-t border-[#2B1B17]/10 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-[14px] bg-[#F1E4D8] p-6 space-y-2 text-xs sm:text-sm text-[#2F2421]">
          <p>{REQUIRED_NOTICES.allergyNotice}</p>
          <p className="text-[#7C6D68]">{REQUIRED_NOTICES.cancellationNotice}</p>
          <div className="pt-2">
            <Link to="/contact" className="text-sm font-medium text-[#C2185B] hover:underline">
              Still have a question? Contact our concierge &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
