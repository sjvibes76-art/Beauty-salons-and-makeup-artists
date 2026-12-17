import React, { useState } from 'react';
import { Gift, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG, REQUIRED_NOTICES } from '../data/salonData';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { resolveGiftCardAmount, validateEmail } from '../utils/salonLogic';

const PRESET_AMOUNTS = [50, 100, 150] as const;

export function GiftCardsPage() {
  const [preset, setPreset] = useState<number | 'custom'>(100);
  const [customAmount, setCustomAmount] = useState('200');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('Treat yourself to a luminous salon day in Austin!');
  const [error, setError] = useState('');
  const [previewConfirmed, setPreviewConfirmed] = useState(false);

  const amountCheck = resolveGiftCardAmount(preset, customAmount);
  const displayAmount = amountCheck.valid ? amountCheck.amount : 0;

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amountCheck.valid) {
      setError(amountCheck.error || 'Invalid amount.');
      return;
    }
    if (!recipientName.trim() || !senderName.trim() || !validateEmail(recipientEmail)) {
      setError('Please enter recipient name, valid recipient email, and your name.');
      return;
    }
    setError('');
    setPreviewConfirmed(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Gift Cards' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Interactive Gift Card Demo
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Give the Gift of Effortless Glow
            </h1>
            <p className="text-base text-[#7C6D68]">
              Customize a digital studio gift card below. Note: This is an interactive preview demo with no live payment processing—visit or call our studio to purchase physical gold-foil cards or digital e-cards.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <form
            onSubmit={handlePreviewSubmit}
            noValidate
            className="lg:col-span-7 rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-6"
          >
            <div>
              <p className="text-xs font-medium text-[#2B1B17] mb-2.5">Select Gift Value (USD)</p>
              <div className="flex flex-wrap gap-2.5">
                {PRESET_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setPreset(amt);
                      setPreviewConfirmed(false);
                    }}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium tabular-nums cursor-pointer transition-colors ${
                      preset === amt
                        ? 'bg-[#2B1B17] text-[#FBF4EE]'
                        : 'bg-[#F1E4D8] text-[#2B1B17] hover:bg-[#EFD9C3]'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setPreset('custom');
                    setPreviewConfirmed(false);
                  }}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                    preset === 'custom'
                      ? 'bg-[#2B1B17] text-[#FBF4EE]'
                      : 'bg-[#F1E4D8] text-[#2B1B17] hover:bg-[#EFD9C3]'
                  }`}
                >
                  Custom Amount
                </button>
              </div>

              {preset === 'custom' && (
                <div className="mt-3 max-w-xs">
                  <label htmlFor="gc-custom" className="block text-xs font-medium mb-1">
                    Custom Amount ($25 – $1,000)
                  </label>
                  <input
                    id="gc-custom"
                    type="number"
                    min={25}
                    max={1000}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm tabular-nums"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="gc-rec-name" className="block text-xs font-medium mb-1">
                  Recipient Name *
                </label>
                <input
                  id="gc-rec-name"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Maya Lin"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                />
              </div>
              <div>
                <label htmlFor="gc-rec-email" className="block text-xs font-medium mb-1">
                  Recipient Email *
                </label>
                <input
                  id="gc-rec-email"
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="maya@example.com"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="gc-sender" className="block text-xs font-medium mb-1">
                  From (Your Name) *
                </label>
                <input
                  id="gc-sender"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Jordan Rivera"
                  className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="gc-message" className="block text-xs font-medium mb-1">
                  Personal Note
                </label>
                <textarea
                  id="gc-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                />
                <p className="text-xs text-[#7C6D68] mt-1">{REQUIRED_NOTICES.formHealthNotice}</p>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-[#C2185B] font-medium">
                {error}
              </p>
            )}

            {previewConfirmed && (
              <div className="rounded-[14px] bg-[#E8DDF5]/60 p-4 flex items-start gap-2.5 text-sm text-[#2B1B17]">
                <CheckCircle2 className="w-5 h-5 text-[#C2185B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Demo gift card preview finalized for <strong>{recipientName}</strong> (${displayAmount}). No payment was processed and no email was sent; call{' '}
                  <a href={BRAND_CONFIG.phoneHref} className="underline text-[#C2185B] tabular-nums">
                    {BRAND_CONFIG.phoneDisplay}
                  </a>{' '}
                  to complete an official studio gift purchase.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
            >
              Generate Demo Gift Card Preview
            </button>
          </form>

          {/* Live Gift Card Preview */}
          <div className="lg:col-span-5 space-y-4 sticky top-24">
            <div className="rounded-[18px] bg-gradient-to-br from-[#2B1B17] via-[#1A100D] to-[#3A241E] text-[#FBF4EE] p-7 sm:p-8 shadow-2xl border border-[#EFD9C3]/25 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <BrandLogo variant="light" compact />
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#EFD9C3] font-medium">
                  Demo Preview
                </span>
              </div>

              <div className="py-4 border-y border-[#FBF4EE]/15 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-[#EFD9C3]">Gift Value</span>
                <span className="font-display text-4xl font-semibold tabular-nums text-white">
                  ${displayAmount}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-[#EFD9C3]/80">For:</span>{' '}
                  <span className="font-medium">{recipientName || 'Special Guest'}</span>
                </p>
                <p>
                  <span className="text-[#EFD9C3]/80">From:</span>{' '}
                  <span className="font-medium">{senderName || 'With Love'}</span>
                </p>
                <p className="text-xs italic text-[#FBF4EE]/85 pt-1 leading-relaxed">
                  &ldquo;{message}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#EFD9C3]/75 pt-2">
                <span className="inline-flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                  Redeemable in Austin Studio
                </span>
                <span>No real payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
