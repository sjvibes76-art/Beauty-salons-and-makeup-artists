import React, { useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { CAREER_OPENINGS, REQUIRED_NOTICES } from '../data/salonData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail, validateUSPhone } from '../utils/salonLogic';

export function CareersPage() {
  const [role, setRole] = useState<string>(CAREER_OPENINGS[0].title);
  const [inquiryType, setInquiryType] = useState<'employment' | 'booth'>('employment');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [licenseNum, setLicenseNum] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !validateEmail(email) || !validateUSPhone(phone)) {
      setError('Please enter your full name, valid email, and 10-digit US phone number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="py-12 lg:py-16 space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Careers & Booth Rental' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Join Our Austin Atelier
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Careers &amp; Boutique Booth Rental
            </h1>
            <p className="text-base text-[#7C6D68]">
              Grow behind the chair with continuing education, supportive front-desk concierge care, or flexible independent booth suites.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAREER_OPENINGS.map((job) => (
            <div
              key={job.id}
              className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-[#C2185B] font-medium">{job.type}</p>
                <h2 className="font-display text-xl font-semibold text-[#2B1B17]">{job.title}</h2>
                <p className="text-sm text-[#7C6D68] leading-relaxed">{job.requirements}</p>
              </div>
              <a
                href="#career-form"
                onClick={() => {
                  setInquiryType('employment');
                  setRole(job.title);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2B1B17] hover:text-[#C2185B]"
              >
                <Briefcase className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                <span>Apply for This Role &rarr;</span>
              </a>
            </div>
          ))}
        </div>

        {/* Application / Booth Rental Form */}
        <section
          id="career-form"
          className="rounded-[14px] bg-[#F1E4D8] border border-[#2B1B17]/10 p-6 sm:p-8 max-w-3xl space-y-6"
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setInquiryType('employment')}
              className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer ${
                inquiryType === 'employment'
                  ? 'bg-[#2B1B17] text-[#FBF4EE]'
                  : 'bg-[#FBF4EE] text-[#2B1B17]'
              }`}
            >
              Team Application
            </button>
            <button
              type="button"
              onClick={() => setInquiryType('booth')}
              className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer ${
                inquiryType === 'booth'
                  ? 'bg-[#2B1B17] text-[#FBF4EE]'
                  : 'bg-[#FBF4EE] text-[#2B1B17]'
              }`}
            >
              Booth Rental Inquiry
            </button>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B1B17]">
            {inquiryType === 'employment'
              ? 'Submit Your Career Application'
              : 'Boutique Chair & Suite Rental Inquiry'}
          </h2>

          {submitted ? (
            <div className="rounded-[14px] bg-[#FBF4EE] p-5 space-y-2">
              <p className="font-semibold text-[#2B1B17] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
                {inquiryType === 'employment' ? 'Application Recorded' : 'Booth Rental Inquiry Recorded'}
              </p>
              <p className="text-sm text-[#2F2421]">
                Thank you, {name}. Your {inquiryType === 'employment' ? `application for ${role}` : 'booth rental request'} has been saved on screen for our hiring review.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {inquiryType === 'employment' && (
                  <div className="sm:col-span-2">
                    <label htmlFor="car-role" className="block text-xs font-medium mb-1">
                      Position Applying For
                    </label>
                    <select
                      id="car-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                    >
                      {CAREER_OPENINGS.map((j) => (
                        <option key={j.id} value={j.title}>
                          {j.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label htmlFor="car-name" className="block text-xs font-medium mb-1">
                    Full Name *
                  </label>
                  <input
                    id="car-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="car-email" className="block text-xs font-medium mb-1">
                    Email *
                  </label>
                  <input
                    id="car-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="car-phone" className="block text-xs font-medium mb-1">
                    Phone *
                  </label>
                  <input
                    id="car-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(512) 555-0199"
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="car-lic" className="block text-xs font-medium mb-1">
                    State License # (If Applicable)
                  </label>
                  <input
                    id="car-lic"
                    type="text"
                    value={licenseNum}
                    onChange={(e) => setLicenseNum(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="car-port" className="block text-xs font-medium mb-1">
                    Instagram Handle or Portfolio URL
                  </label>
                  <input
                    id="car-port"
                    type="text"
                    value={portfolioLink}
                    onChange={(e) => setPortfolioLink(e.target.value)}
                    placeholder="@yourbeautyhandle"
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
              </div>
              <p className="text-xs text-[#7C6D68]">{REQUIRED_NOTICES.formHealthNotice}</p>
              {error && (
                <p role="alert" className="text-sm text-[#C2185B] font-medium">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
              >
                {inquiryType === 'employment' ? 'Submit Application' : 'Send Booth Inquiry'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
