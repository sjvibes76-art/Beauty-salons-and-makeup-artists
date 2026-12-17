import React, { useState } from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { WORKSHOPS, REQUIRED_NOTICES } from '../data/salonData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail, validateUSPhone } from '../utils/salonLogic';

export function AcademyPage() {
  const [selectedWorkshop, setSelectedWorkshop] = useState<string>(WORKSHOPS[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('Beginner / Personal Use');
  const [error, setError] = useState('');
  const [registered, setRegistered] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !validateEmail(email) || !validateUSPhone(phone)) {
      setError('Please enter your name, valid email, and 10-digit US phone number.');
      return;
    }
    setError('');
    setRegistered(true);
  };

  return (
    <div className="py-12 lg:py-16 space-y-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Beauty Academy & Workshops' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              Small-Group Education
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Beauty Academy &amp; Workshops
            </h1>
            <p className="text-base text-[#7C6D68]">
              Intimate studio classes for guests mastering everyday beauty and licensed pros elevating bridal craft.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORKSHOPS.map((ws) => (
            <article
              key={ws.id}
              className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#7C6D68]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C2185B]" aria-hidden="true" />
                    {ws.date}
                  </span>
                  <span className="font-medium text-[#C2185B] tabular-nums">
                    {ws.seatsLeft} seats left
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">{ws.title}</h2>
                <p className="text-xs text-[#7C6D68]">Instructor: {ws.instructor}</p>
                <p className="text-sm text-[#2F2421] leading-relaxed">{ws.summary}</p>
              </div>

              <div className="pt-4 border-t border-[#2B1B17]/10 flex items-center justify-between">
                <span className="font-display text-2xl font-semibold text-[#2B1B17] tabular-nums">
                  ${ws.priceUsd}
                </span>
                <a
                  href="#workshop-register"
                  onClick={() => setSelectedWorkshop(ws.title)}
                  className="px-5 py-2 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs sm:text-sm font-medium"
                >
                  Reserve Seat
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Registration Form */}
        <section
          id="workshop-register"
          className="rounded-[14px] bg-[#F1E4D8] border border-[#2B1B17]/10 p-6 sm:p-8 max-w-3xl"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B1B17] mb-2">
            Workshop Seat Registration
          </h2>
          <p className="text-sm text-[#7C6D68] mb-5">
            Submit your seat request below and our academy coordinator will hold your spot in studio.
          </p>

          {registered ? (
            <div className="rounded-[14px] bg-[#FBF4EE] p-5 space-y-2">
              <p className="font-semibold text-[#2B1B17] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#C2185B]" aria-hidden="true" />
                Seat Request Saved
              </p>
              <p className="text-sm text-[#2F2421]">
                Thank you, {name}. Your registration interest for <strong>{selectedWorkshop}</strong> ({experience}) has been recorded on screen.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRegister} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="ws-select" className="block text-xs font-medium mb-1">
                    Select Class or Workshop
                  </label>
                  <select
                    id="ws-select"
                    value={selectedWorkshop}
                    onChange={(e) => setSelectedWorkshop(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  >
                    {WORKSHOPS.map((ws) => (
                      <option key={ws.id} value={ws.title}>
                        {ws.title} (${ws.priceUsd})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ws-name" className="block text-xs font-medium mb-1">
                    Full Name *
                  </label>
                  <input
                    id="ws-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ws-email" className="block text-xs font-medium mb-1">
                    Email *
                  </label>
                  <input
                    id="ws-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ws-phone" className="block text-xs font-medium mb-1">
                    Phone *
                  </label>
                  <input
                    id="ws-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(512) 555-0199"
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="ws-exp" className="block text-xs font-medium mb-1">
                    Skill Level
                  </label>
                  <select
                    id="ws-exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                  >
                    <option>Beginner / Personal Use</option>
                    <option>Intermediate Enthusiast</option>
                    <option>Licensed Pro / Student</option>
                  </select>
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
                Register Interest
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
