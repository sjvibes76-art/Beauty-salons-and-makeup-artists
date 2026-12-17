import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_CONFIG } from '../data/salonData';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${BRAND_CONFIG.name} | Look Good. Feel Unstoppable.`,
    description: `Full-service hair, nails, skincare, lashes, and bridal makeup studio in ${BRAND_CONFIG.cityState}.`,
  },
  '/services': {
    title: `Services & Price Menu | ${BRAND_CONFIG.name}`,
    description: 'Explore USD pricing for haircuts, balayage, gel manicures, glass-skin facials, lashes, waxing, and makeup.',
  },
  '/book': {
    title: `Book Appointment Online | ${BRAND_CONFIG.name}`,
    description: 'Schedule hair, skin, nail, or makeup appointments online with live duration and total pricing.',
  },
  '/bridal': {
    title: `Bridal Hair & Makeup Studio | ${BRAND_CONFIG.name}`,
    description: `On-location bridal makeup and hair packages in ${BRAND_CONFIG.cityState} and surrounding areas.`,
  },
  '/portfolio': {
    title: `Makeup Artist Portfolio | ${BRAND_CONFIG.name}`,
    description: 'Browse bridal, soft glam, natural, editorial, and mature skin makeup transformations.',
  },
  '/gallery': {
    title: `Transformations Gallery | ${BRAND_CONFIG.name}`,
    description: 'Compare real before-and-after hair color, cuts, nails, skin, lash, and makeup transformations.',
  },
  '/team': {
    title: `Meet Our Stylists & Artists | ${BRAND_CONFIG.name}`,
    description: 'Licensed hair colorists, bridal makeup artists, estheticians, and nail specialists.',
  },
  '/packages': {
    title: `Packages & VIP Memberships | ${BRAND_CONFIG.name}`,
    description: 'Save with curated beauty packages and monthly Glow, Shine, and VIP Atelier memberships.',
  },
  '/gift-cards': {
    title: `Digital & Studio Gift Cards | ${BRAND_CONFIG.name}`,
    description: 'Preview and customize a beauty gift card for birthdays, bridal showers, and holidays.',
  },
  '/shop': {
    title: `Studio Shop | ${BRAND_CONFIG.name}`,
    description: 'Browse salon-approved hair care, skincare, makeup, and pro styling tools.',
  },
  '/academy': {
    title: `Beauty Academy & Workshops | ${BRAND_CONFIG.name}`,
    description: 'Hands-on makeup masterclasses, self-makeup lessons, and hair styling workshops.',
  },
  '/about': {
    title: `Our Story & Sanitation Standards | ${BRAND_CONFIG.name}`,
    description: 'Learn about our studio philosophy, certifications, and hospital-grade hygiene practices.',
  },
  '/reviews': {
    title: `Client Reviews | ${BRAND_CONFIG.name}`,
    description: 'Read 5-star client testimonials from Google, Yelp, and The Knot.',
  },
  '/blog': {
    title: `Beauty Tips Journal | ${BRAND_CONFIG.name}`,
    description: 'Expert hair care, skincare routines, and bridal beauty prep timelines.',
  },
  '/tools': {
    title: `Beauty Quiz & Bridal Timeline | ${BRAND_CONFIG.name}`,
    description: 'Take our personalized beauty style quiz and print your bridal beauty prep checklist.',
  },
  '/faq': {
    title: `Frequently Asked Questions | ${BRAND_CONFIG.name}`,
    description: 'Answers on cancellation policies, deposits, patch tests, bridal trials, and hygiene.',
  },
  '/careers': {
    title: `Careers & Booth Rental | ${BRAND_CONFIG.name}`,
    description: 'Join our Austin beauty team or inquire about boutique booth rental.',
  },
  '/contact': {
    title: `Contact & Hours | ${BRAND_CONFIG.name}`,
    description: `Visit ${BRAND_CONFIG.name} in ${BRAND_CONFIG.cityState}. Call, text, or send an inquiry.`,
  },
  '/legal': {
    title: `Legal, Privacy & Studio Policies | ${BRAND_CONFIG.name}`,
    description: 'Privacy Policy, Terms of Service, Cancellation Policy, Health & Safety, and CCPA Notice.',
  },
};

export function SeoManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: `${BRAND_CONFIG.name} | ${BRAND_CONFIG.cityState}`,
      description: BRAND_CONFIG.tagline,
    };
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}
