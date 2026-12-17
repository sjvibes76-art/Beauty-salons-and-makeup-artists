import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { BRAND_CONFIG, REQUIRED_NOTICES } from '../data/salonData';
import { validateEmail } from '../utils/salonLogic';

export function DiscountModal() {
  const {
    discountModalOpen,
    closeDiscountModal,
    discountClaimed,
    markDiscountClaimed,
  } = useSalon();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  // Lock body scroll & support Escape key while open
  useEffect(() => {
    if (!discountModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDiscountModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [discountModalOpen, closeDiscountModal]);

  if (!discountModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError('Please enter a valid email address (e.g. you@example.com).');
      return;
    }
    setError('');
    markDiscountClaimed();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1A100D]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discount-modal-title"
      onClick={closeDiscountModal}
    >
      <div
        className="relative w-full max-w-md rounded-[14px] bg-[#FBF4EE] text-[#2F2421] shadow-2xl border border-[#2B1B17]/15 p-7 sm:p-8 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeDiscountModal}
          aria-label="Close first visit offer"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-[#7C6D68] hover:text-[#2B1B17] hover:bg-[#F1E4D8] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {discountClaimed ? (
          <div className="text-center space-y-4 py-2">
            <div className="w-12 h-12 rounded-full bg-[#E8DDF5] text-[#2B1B17] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-[#C2185B]" aria-hidden="true" />
            </div>
            <h2 id="discount-modal-title" className="font-display text-2xl font-semibold text-[#2B1B17]">
              Your 15% Welcome Code Is Ready
            </h2>
            <p className="text-sm text-[#7C6D68] leading-relaxed">
              Mention code <strong className="text-[#2B1B17] font-semibold">WELCOME15</strong> in your booking notes or at checkout inside our Austin studio for 15% off your first visit.
            </p>
            <div className="py-3 px-4 rounded-[14px] bg-[#F1E4D8] border border-[#2B1B17]/10 font-mono text-base font-semibold tracking-wider text-[#2B1B17]">
              WELCOME15
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <Link
                to="/book"
                onClick={closeDiscountModal}
                className="flex-1 py-3 px-5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium text-center transition-colors"
              >
                Book Appointment
              </Link>
              <button
                type="button"
                onClick={closeDiscountModal}
                className="py-3 px-5 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-medium hover:bg-[#F1E4D8] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#C2185B]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              New Guest Welcome
            </p>
            <h2 id="discount-modal-title" className="font-display text-3xl font-semibold text-[#2B1B17] leading-tight">
              15% Off Your First Visit
            </h2>
            <p className="text-sm text-[#7C6D68] leading-relaxed">
              Enjoy 15% toward your first haircut, dimensional balayage, glass-skin facial, or gel manicure at {BRAND_CONFIG.name}.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-3 pt-1">
              <div>
                <label htmlFor="discount-email-input" className="block text-xs font-medium text-[#2B1B17] mb-1.5">
                  Email Address
                </label>
                <input
                  id="discount-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm text-[#2F2421] placeholder:text-[#7C6D68]/60"
                />
                {error && (
                  <p role="alert" className="text-xs text-[#C2185B] mt-1.5 font-medium">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Reveal My 15% Welcome Code
              </button>

              <p className="text-[11px] text-[#7C6D68] leading-snug">
                {REQUIRED_NOTICES.formHealthNotice} Valid for new studio guests on select single services.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
