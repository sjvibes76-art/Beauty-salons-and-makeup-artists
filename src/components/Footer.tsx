import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook, MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_CONFIG, REQUIRED_NOTICES } from '../data/salonData';
import { validateEmail } from '../utils/salonLogic';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid US email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#2B1B17] text-[#FBF4EE] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FBF4EE]/15">
          {/* Column 1: Brand, Contact & License */}
          <div className="space-y-4">
            <Link to="/" className="inline-block" aria-label={BRAND_CONFIG.name}>
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-[#EFD9C3]/90 leading-relaxed max-w-xs">
              {BRAND_CONFIG.tagline} Serving {BRAND_CONFIG.serviceArea}.
            </p>
            <div className="space-y-2 text-sm text-[#FBF4EE]/85">
              <a
                href={BRAND_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-[#EFD9C3] transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#EFD9C3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.address}</span>
              </a>
              <a
                href={BRAND_CONFIG.phoneHref}
                className="flex items-center gap-2 hover:text-[#EFD9C3] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#EFD9C3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_CONFIG.emailHref}
                className="flex items-center gap-2 hover:text-[#EFD9C3] transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#EFD9C3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.email}</span>
              </a>
            </div>
            <p className="text-xs text-[#EFD9C3]/80 pt-1">
              License #{BRAND_CONFIG.licenseNumber} · {BRAND_CONFIG.insuranceNote}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-display text-lg font-medium text-[#EFD9C3] mb-4">Salon &amp; Services</h2>
            <ul className="space-y-2 text-sm text-[#FBF4EE]/85">
              <li><Link to="/services" className="hover:text-white transition-colors">Services &amp; Price Menu</Link></li>
              <li><Link to="/book" className="hover:text-white transition-colors">Book Appointment</Link></li>
              <li><Link to="/bridal" className="hover:text-white transition-colors">Bridal &amp; Events</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Makeup Artist Portfolio</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Before &amp; After Gallery</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Meet the Stylists</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Packages &amp; Memberships</Link></li>
              <li><Link to="/gift-cards" className="hover:text-white transition-colors">Gift Cards</Link></li>
            </ul>
          </div>

          {/* Column 3: Studio & Resources */}
          <div>
            <h2 className="font-display text-lg font-medium text-[#EFD9C3] mb-4">Studio &amp; Resources</h2>
            <ul className="space-y-2 text-sm text-[#FBF4EE]/85 mb-6">
              <li><Link to="/shop" className="hover:text-white transition-colors">Studio Shop</Link></li>
              <li><Link to="/academy" className="hover:text-white transition-colors">Beauty Academy &amp; Workshops</Link></li>
              <li><Link to="/tools" className="hover:text-white transition-colors">Beauty Quiz &amp; Bridal Checklist</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story &amp; Sanitation</Link></li>
              <li><Link to="/reviews" className="hover:text-white transition-colors">Client Reviews</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Beauty Tips Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers &amp; Booth Rental</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>

            <div className="text-xs text-[#FBF4EE]/75 space-y-1">
              <p className="font-semibold text-[#EFD9C3]">Studio Hours</p>
              {BRAND_CONFIG.hours.map((row) => (
                <p key={row.days}>
                  {row.days}: {row.time}
                </p>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-medium text-[#EFD9C3] mb-2">Studio Dispatch</h2>
              <p className="text-sm text-[#FBF4EE]/80 mb-4">
                Seasonal hair care tips, workshop seats, and VIP member openings.
              </p>

              {newsletterDone ? (
                <div className="p-3.5 rounded-[14px] bg-[#1A100D] border border-[#EFD9C3]/25 flex items-start gap-2.5 text-sm text-[#EFD9C3]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#EFD9C3]" aria-hidden="true" />
                  <span>You are added to our local studio dispatch preview list.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for newsletter
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-full bg-[#1A100D] border border-[#FBF4EE]/20 text-sm text-[#FBF4EE] placeholder:text-[#FBF4EE]/45 focus:border-[#EFD9C3]"
                  />
                  {newsletterError && (
                    <p role="alert" className="text-xs text-[#EFD9C3]">
                      {newsletterError}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full py-2.5 px-5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Join the List
                  </button>
                  <p className="text-[11px] text-[#FBF4EE]/60 leading-snug">
                    {REQUIRED_NOTICES.formHealthNotice}
                  </p>
                </form>
              )}
            </div>

            <div>
              <p className="text-xs font-medium text-[#EFD9C3] mb-2.5">Follow &amp; Reviews</p>
              <div className="flex flex-wrap gap-2">
                {BRAND_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} (opens in new tab)`}
                    className="px-3 py-1.5 rounded-full bg-[#1A100D] hover:bg-[#C2185B] text-xs text-[#FBF4EE] transition-colors inline-flex items-center gap-1.5"
                  >
                    {social.name === 'Instagram' && <Instagram className="w-3.5 h-3.5" aria-hidden="true" />}
                    {social.name === 'Facebook' && <Facebook className="w-3.5 h-3.5" aria-hidden="true" />}
                    {social.name === 'YouTube' && <Youtube className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Required Salon Policy Notices */}
        <div className="py-6 border-b border-[#FBF4EE]/15 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#EFD9C3]/85 leading-relaxed">
          <p>{REQUIRED_NOTICES.allergyNotice}</p>
          <p>{REQUIRED_NOTICES.cancellationNotice}</p>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBF4EE]/70">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/legal#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/legal#terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/legal#cancellation" className="hover:text-white transition-colors">Cancellation &amp; Deposits</Link>
            <Link to="/legal#health-safety" className="hover:text-white transition-colors">Health &amp; Safety</Link>
            <Link to="/legal#ccpa" className="hover:text-white transition-colors">California Privacy Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
