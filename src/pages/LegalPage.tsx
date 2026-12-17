import { BRAND_CONFIG, REQUIRED_NOTICES } from '../data/salonData';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function LegalPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Legal & Studio Policies' }]} />
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
            Legal &amp; Salon Policies
          </h1>
          <p className="text-sm text-[#7C6D68] mt-2">
            {BRAND_CONFIG.name} · {BRAND_CONFIG.address} · License #{BRAND_CONFIG.licenseNumber}
          </p>

          {/* In-page anchor navigation */}
          <div className="flex flex-wrap gap-3 pt-4 text-sm">
            <a href="#privacy" className="text-[#C2185B] hover:underline">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#terms" className="text-[#C2185B] hover:underline">Terms of Service</a>
            <span aria-hidden="true">·</span>
            <a href="#cancellation" className="text-[#C2185B] hover:underline">Cancellation &amp; Deposit Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#health-safety" className="text-[#C2185B] hover:underline">Health &amp; Safety</a>
            <span aria-hidden="true">·</span>
            <a href="#ccpa" className="text-[#C2185B] hover:underline">CCPA Privacy Notice</a>
          </div>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-[#2F2421] leading-relaxed">
          <section id="privacy" className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-3 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">Privacy Policy</h2>
            <p>
              {BRAND_CONFIG.name} respects the privacy of our US guests. Information entered into appointment requests, bridal inquiries, or newsletter forms on this site stays local to your browser session unless you contact our studio directly by phone or email.
            </p>
            <p className="text-[#7C6D68]">
              {REQUIRED_NOTICES.formHealthNotice} Please share sensitive allergy or skin-history disclosures directly with your licensed provider in person prior to service.
            </p>
          </section>

          <section id="terms" className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-3 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">Terms of Service</h2>
            <p>
              Listed prices are starting rates in US Dollars (USD) and may adjust based on hair density, length, corrective color complexity, or on-location travel distance. Gift card and booking previews on this website are demonstration flows with no automated payment processing.
            </p>
          </section>

          <section id="cancellation" className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-3 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
              Cancellation &amp; Deposit Policy
            </h2>
            <p>{REQUIRED_NOTICES.cancellationNotice}</p>
            <p className="text-[#7C6D68]">
              Color transformations, keratin treatments, lash extensions, and bridal party reservations may require a 25% booking deposit applied toward your appointment total. Late arrivals exceeding 15 minutes may be adjusted or rescheduled to respect subsequent guests.
            </p>
          </section>

          <section id="health-safety" className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 p-6 sm:p-8 space-y-3 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
              Health &amp; Safety Policy
            </h2>
            <p>{REQUIRED_NOTICES.allergyNotice}</p>
            <p className="text-[#7C6D68]">
              All metal instruments are autoclaved and sealed between guests, single-use files and wands are discarded after each service, and artists reserve the right to reschedule services if an active skin infection, open lesion, or contraindication is observed.
            </p>
          </section>

          <section id="ccpa" className="rounded-[14px] bg-[#F1E4D8] border border-[#2B1B17]/10 p-6 sm:p-8 space-y-3 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
              CCPA &amp; US State Privacy Notice
            </h2>
            <p>
              Under the California Consumer Privacy Act (CCPA/CPRA) and applicable US state privacy laws, residents have the right to know what personal information is collected, request deletion of personal data, and opt out of the sale or sharing of personal information. {BRAND_CONFIG.name} does not sell personal information to third parties.
            </p>
            <p className="text-xs text-[#7C6D68]">
              Privacy requests may be directed to{' '}
              <a href={BRAND_CONFIG.emailHref} className="text-[#C2185B] underline">
                {BRAND_CONFIG.email}
              </a>{' '}
              or{' '}
              <a href={BRAND_CONFIG.phoneHref} className="text-[#C2185B] underline tabular-nums">
                {BRAND_CONFIG.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
