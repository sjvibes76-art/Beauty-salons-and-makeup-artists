import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, Calendar, Clock, User } from 'lucide-react';
import {
  SERVICES_MENU,
  STYLISTS,
  REQUIRED_NOTICES,
  BRAND_CONFIG,
} from '../data/salonData';
import {
  calculateBookingTotals,
  generateAvailabilitySlots,
  validateEmail,
  validateUSPhone,
  formatDuration,
} from '../utils/salonLogic';
import { Breadcrumbs } from '../components/Breadcrumbs';

const STEPS = [
  { num: 1, label: 'Services' },
  { num: 2, label: 'Artist' },
  { num: 3, label: 'Date & Time' },
  { num: 4, label: 'Details' },
];

export function BookingPage() {
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const paramService = searchParams.get('service');
    if (paramService && SERVICES_MENU.some((s) => s.id === paramService)) {
      return [paramService];
    }
    return [SERVICES_MENU[0].id];
  });

  const [stylistId, setStylistId] = useState<string>(() => {
    const paramStylist = searchParams.get('stylist');
    if (paramStylist && STYLISTS.some((st) => st.id === paramStylist)) {
      return paramStylist;
    }
    return 'first-available';
  });

  const [selectedDate, setSelectedDate] = useState<string>(
    () => searchParams.get('date') || '2026-12-22'
  );
  const [selectedTime, setSelectedTime] = useState<string>(
    () => searchParams.get('time') || '10:30 AM'
  );

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [notes, setNotes] = useState('');
  const [agreedPolicies, setAgreedPolicies] = useState(false);

  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const paramService = searchParams.get('service');
    if (paramService && SERVICES_MENU.some((s) => s.id === paramService)) {
      setSelectedIds((prev) => (prev.includes(paramService) ? prev : [...prev, paramService]));
    }
  }, [searchParams]);

  const selectedServices = SERVICES_MENU.filter((s) => selectedIds.includes(s.id));
  const totals = calculateBookingTotals(selectedServices);
  const timeSlots = generateAvailabilitySlots(selectedDate, stylistId);
  const selectedStylistObj = STYLISTS.find((s) => s.id === stylistId);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setFormError('Please select at least one service.');
      setStep(1);
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Please enter your first and last name.');
      return;
    }
    if (!validateEmail(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!validateUSPhone(phone)) {
      setFormError('Please enter a valid 10-digit US phone number.');
      return;
    }
    if (!agreedPolicies) {
      setFormError('Please acknowledge our 24-hour cancellation and allergy notice.');
      return;
    }

    setFormError('');
    setConfirmedRef(`AUR-${Math.floor(100000 + Math.random() * 900000)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedRef) {
    return (
      <div className="py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <Breadcrumbs items={[{ label: 'Online Booking' }]} />
          <div className="rounded-[14px] bg-white/85 border border-[#2B1B17]/15 p-8 sm:p-10 space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#E8DDF5] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-[#C2185B]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#C2185B] font-medium">
                  Appointment Summary
                </p>
                <h1 className="font-display text-3xl font-semibold text-[#2B1B17]">
                  Reservation Request Recorded
                </h1>
              </div>
            </div>

            <p className="text-sm text-[#7C6D68] leading-relaxed">
              Thank you, <strong className="text-[#2B1B17]">{firstName} {lastName}</strong>. Below is your complete on-screen appointment summary (reference <span className="font-mono font-semibold text-[#2B1B17]">{confirmedRef}</span>). Because this online showcase runs locally in your browser without a live booking server, please call or text{' '}
              <a href={BRAND_CONFIG.phoneHref} className="text-[#C2185B] underline tabular-nums">
                {BRAND_CONFIG.phoneDisplay}
              </a>{' '}
              to finalize your studio calendar hold.
            </p>

            <div className="rounded-[14px] bg-[#F1E4D8] p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#7C6D68]">Date &amp; Time</span>
                <span className="font-medium text-[#2B1B17]">
                  {selectedDate} at {selectedTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7C6D68]">Artist</span>
                <span className="font-medium text-[#2B1B17]">
                  {selectedStylistObj ? selectedStylistObj.name : 'First Available Artist'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7C6D68]">Estimated Duration</span>
                <span className="font-medium text-[#2B1B17] tabular-nums">{totals.formattedDuration}</span>
              </div>
              <div className="pt-2 border-t border-[#2B1B17]/10 space-y-1.5">
                {selectedServices.map((srv) => (
                  <div key={srv.id} className="flex justify-between">
                    <span>{srv.name}</span>
                    <span className="tabular-nums font-medium">${srv.priceUsd}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#2B1B17]/15 flex justify-between text-base font-semibold text-[#2B1B17]">
                <span>Estimated Total</span>
                <span className="tabular-nums">${totals.totalPriceUsd}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setConfirmedRef(null);
                  setStep(1);
                }}
                className="px-6 py-3 rounded-full bg-[#2B1B17] text-[#FBF4EE] text-sm font-medium cursor-pointer"
              >
                Book Another Appointment
              </button>
              <Link
                to="/services"
                className="px-6 py-3 rounded-full border border-[#2B1B17]/20 text-[#2B1B17] text-sm font-medium hover:bg-[#F1E4D8]"
              >
                Return to Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Breadcrumbs items={[{ label: 'Online Booking' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
            Book Your Appointment
          </h1>
          <p className="text-base text-[#7C6D68] mt-2">
            Select one or more services, choose your preferred artist, and preview open studio times.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex flex-wrap gap-2">
          {STEPS.map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                step === s.num
                  ? 'bg-[#2B1B17] text-[#FBF4EE]'
                  : step > s.num
                  ? 'bg-[#E8DDF5] text-[#2B1B17]'
                  : 'bg-[#F1E4D8] text-[#7C6D68]'
              }`}
            >
              {s.num}. {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Step Content */}
          <div className="lg:col-span-8 rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-6">
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                  Step 1: Choose Your Services (Multiple Allowed)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES_MENU.map((srv) => {
                    const checked = selectedIds.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => toggleService(srv.id)}
                        aria-pressed={checked}
                        className={`text-left p-4 rounded-[14px] border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          checked
                            ? 'bg-[#F1E4D8] border-[#C2185B]'
                            : 'bg-[#FBF4EE] border-[#2B1B17]/10 hover:border-[#2B1B17]/30'
                        }`}
                      >
                        <div>
                          <p className="text-xs text-[#7C6D68]">{srv.category}</p>
                          <p className="font-medium text-sm text-[#2B1B17] mt-0.5">{srv.name}</p>
                          <p className="text-xs text-[#7C6D68] mt-1 tabular-nums">
                            ${srv.priceUsd} · {formatDuration(srv.durationMins)}
                          </p>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                            checked ? 'bg-[#C2185B] text-white' : 'border border-[#2B1B17]/25'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={selectedIds.length === 0}
                    onClick={() => setStep(2)}
                    className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] disabled:opacity-40 text-white text-sm font-medium cursor-pointer"
                  >
                    Continue to Artist
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                  Step 2: Select Your Stylist or Artist
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStylistId('first-available')}
                    className={`p-4 rounded-[14px] border text-left cursor-pointer ${
                      stylistId === 'first-available'
                        ? 'bg-[#F1E4D8] border-[#C2185B]'
                        : 'bg-[#FBF4EE] border-[#2B1B17]/10'
                    }`}
                  >
                    <p className="font-medium text-[#2B1B17]">First Available Licensed Artist</p>
                    <p className="text-xs text-[#7C6D68] mt-1">
                      Fastest opening matched to your selected services.
                    </p>
                  </button>

                  {STYLISTS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStylistId(st.id)}
                      className={`p-4 rounded-[14px] border text-left cursor-pointer ${
                        stylistId === st.id
                          ? 'bg-[#F1E4D8] border-[#C2185B]'
                          : 'bg-[#FBF4EE] border-[#2B1B17]/10'
                      }`}
                    >
                      <p className="font-medium text-[#2B1B17]">{st.name}</p>
                      <p className="text-xs text-[#C2185B]">{st.role}</p>
                      <p className="text-xs text-[#7C6D68] mt-1">{st.specialties.join(' · ')}</p>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-2.5 rounded-full border border-[#2B1B17]/20 text-sm font-medium cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
                  >
                    Continue to Date &amp; Time
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                  Step 3: Choose Date &amp; Time
                </h2>
                <div className="max-w-xs">
                  <label htmlFor="booking-date" className="block text-xs font-medium text-[#2B1B17] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-[#2B1B17] mb-2">Available Studio Times</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`py-2.5 px-4 rounded-full text-sm font-medium transition-colors tabular-nums ${
                          !slot.available
                            ? 'bg-[#F1E4D8]/50 text-[#7C6D68]/50 line-through cursor-not-allowed'
                            : selectedTime === slot.time
                            ? 'bg-[#C2185B] text-white cursor-pointer'
                            : 'bg-[#FBF4EE] border border-[#2B1B17]/15 text-[#2B1B17] hover:bg-[#F1E4D8] cursor-pointer'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 rounded-full border border-[#2B1B17]/20 text-sm font-medium cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
                  >
                    Continue to Contact Info
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <form onSubmit={handleConfirm} noValidate className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                  Step 4: Your Contact Details &amp; Notes
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="bk-first" className="block text-xs font-medium mb-1">
                      First Name *
                    </label>
                    <input
                      id="bk-first"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-last" className="block text-xs font-medium mb-1">
                      Last Name *
                    </label>
                    <input
                      id="bk-last"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-email" className="block text-xs font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="block text-xs font-medium mb-1">
                      US Phone Number *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 555-0199"
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-zip" className="block text-xs font-medium mb-1">
                      ZIP Code (Optional)
                    </label>
                    <input
                      id="bk-zip"
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="78704"
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-xs font-medium mb-1">
                    Style Preferences or Inspiration Notes
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share hair history, preferred shade, or event timing..."
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                  <p className="text-xs text-[#7C6D68] mt-1">{REQUIRED_NOTICES.formHealthNotice}</p>
                </div>

                <div className="rounded-[14px] bg-[#F1E4D8] p-4 text-xs text-[#2F2421] space-y-2">
                  <p>{REQUIRED_NOTICES.allergyNotice}</p>
                  <p>{REQUIRED_NOTICES.cancellationNotice}</p>
                  <label className="flex items-start gap-2.5 pt-1 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={agreedPolicies}
                      onChange={(e) => setAgreedPolicies(e.target.checked)}
                      className="mt-0.5 accent-[#C2185B]"
                    />
                    <span>I have read the allergy/patch-test and 24-hour cancellation notice.</span>
                  </label>
                </div>

                {formError && (
                  <p role="alert" className="text-sm text-[#C2185B] font-medium">
                    {formError}
                  </p>
                )}

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 rounded-full border border-[#2B1B17]/20 text-sm font-medium cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
                  >
                    Confirm Appointment Summary
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Live Total & Duration Summary */}
          <aside className="lg:col-span-4 rounded-[14px] bg-[#2B1B17] text-[#FBF4EE] p-6 space-y-5 sticky top-24">
            <h2 className="font-display text-2xl font-medium text-[#EFD9C3]">Live Summary</h2>

            <div className="space-y-3 text-sm border-b border-[#FBF4EE]/15 pb-4">
              <div className="flex items-center gap-2 text-[#FBF4EE]/85">
                <User className="w-4 h-4 text-[#EFD9C3]" aria-hidden="true" />
                <span>{selectedStylistObj ? selectedStylistObj.name : 'First Available Artist'}</span>
              </div>
              <div className="flex items-center gap-2 text-[#FBF4EE]/85">
                <Calendar className="w-4 h-4 text-[#EFD9C3]" aria-hidden="true" />
                <span>
                  {selectedDate} · {selectedTime}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#FBF4EE]/85">
                <Clock className="w-4 h-4 text-[#EFD9C3]" aria-hidden="true" />
                <span className="tabular-nums">Total Duration: {totals.formattedDuration}</span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              {selectedServices.length === 0 ? (
                <p className="text-[#FBF4EE]/65 text-xs">No services selected yet.</p>
              ) : (
                selectedServices.map((srv) => (
                  <div key={srv.id} className="flex justify-between gap-2">
                    <span className="text-[#FBF4EE]/90">{srv.name}</span>
                    <span className="tabular-nums font-medium shrink-0">${srv.priceUsd}</span>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t border-[#FBF4EE]/15 flex items-baseline justify-between">
              <span className="text-sm text-[#EFD9C3]">Starting Total (USD)</span>
              <span className="font-display text-3xl font-semibold tabular-nums text-white">
                ${totals.totalPriceUsd}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
