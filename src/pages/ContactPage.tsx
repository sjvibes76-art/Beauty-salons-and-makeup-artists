import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, Car, CheckCircle2, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG, SERVICES_MENU, REQUIRED_NOTICES } from '../data/salonData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail, validateUSPhone } from '../utils/salonLogic';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES_MENU[0].name);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !validateEmail(email) || !validateUSPhone(phone) || !message.trim()) {
      setError('Please complete your name, valid email, 10-digit US phone number, and message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              South Congress Studio · {BRAND_CONFIG.cityState}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Visit, Call, or Message Our Concierge
            </h1>
            <p className="text-base text-[#7C6D68]">
              Questions about color consultations, bridal dates, or parking? Reach us directly by phone, SMS, or message below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Contact Info & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[14px] bg-[#2B1B17] text-[#FBF4EE] p-7 space-y-5">
              <h2 className="font-display text-2xl font-medium text-[#EFD9C3]">Direct Contact</h2>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BRAND_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_CONFIG.smsHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#EFD9C3]/40 hover:bg-[#FBF4EE]/10 text-[#FBF4EE] text-sm font-medium"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Text Us</span>
                </a>
              </div>

              <div className="space-y-3 text-sm text-[#FBF4EE]/90 pt-2">
                <a
                  href={BRAND_CONFIG.emailHref}
                  className="flex items-center gap-2.5 hover:text-[#EFD9C3]"
                >
                  <Mail className="w-4 h-4 text-[#EFD9C3] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONFIG.email}</span>
                </a>
                <a
                  href={BRAND_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#EFD9C3]"
                >
                  <MapPin className="w-4 h-4 text-[#EFD9C3] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BRAND_CONFIG.address}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#EFD9C3] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-0.5">
                    {BRAND_CONFIG.hours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Car className="w-4 h-4 text-[#EFD9C3] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{BRAND_CONFIG.parkingInfo}</span>
                </div>
              </div>
            </div>

            {/* Interactive Map Placeholder Card */}
            <div className="rounded-[14px] bg-[#F1E4D8] border border-[#2B1B17]/10 p-6 space-y-4">
              <div className="aspect-[16/9] rounded-[14px] bg-gradient-to-br from-[#EFD9C3] via-[#FBF4EE] to-[#E8DDF5] border border-[#2B1B17]/10 flex flex-col items-center justify-center p-6 text-center space-y-2">
                <MapPin className="w-8 h-8 text-[#C2185B]" aria-hidden="true" />
                <p className="font-display text-xl font-semibold text-[#2B1B17]">
                  {BRAND_CONFIG.name}
                </p>
                <p className="text-xs text-[#7C6D68] max-w-xs">{BRAND_CONFIG.address}</p>
              </div>
              <a
                href={BRAND_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-5 rounded-full bg-[#2B1B17] hover:bg-[#1A100D] text-[#FBF4EE] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 rounded-[14px] bg-white/85 border border-[#2B1B17]/10 p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#2B1B17] mb-2">
              Send a Studio Message
            </h2>
            <p className="text-sm text-[#7C6D68] mb-6">
              Our concierge team responds during studio hours (Tue–Sat, 9 AM – 7 PM).
            </p>

            {sent ? (
              <div className="rounded-[14px] bg-[#F1E4D8] p-6 space-y-3">
                <p className="font-semibold text-[#2B1B17] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
                  Message Recorded
                </p>
                <p className="text-sm text-[#2F2421]">
                  Thank you, {name}. Your inquiry regarding <strong>{service}</strong> has been saved on screen. For immediate scheduling, please call or text{' '}
                  <a href={BRAND_CONFIG.phoneHref} className="text-[#C2185B] underline tabular-nums">
                    {BRAND_CONFIG.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2 rounded-full bg-[#2B1B17] text-[#FBF4EE] text-xs font-medium cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="block text-xs font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="block text-xs font-medium mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="ct-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 555-0199"
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-service" className="block text-xs font-medium mb-1">
                      Service Interested In
                    </label>
                    <select
                      id="ct-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    >
                      {SERVICES_MENU.map((srv) => (
                        <option key={srv.id} value={srv.name}>
                          {srv.name}
                        </option>
                      ))}
                      <option value="Bridal & Private Group">Bridal &amp; Private Group</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-message" className="block text-xs font-medium mb-1">
                    Message *
                  </label>
                  <textarea
                    id="ct-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our studio team help?"
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                  <p className="text-xs text-[#7C6D68] mt-1">{REQUIRED_NOTICES.formHealthNotice}</p>
                </div>

                {error && (
                  <p role="alert" className="text-sm text-[#C2185B] font-medium">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-8 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
