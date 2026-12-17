// ============================================================================
// CENTRALIZED SALON DATA & CUSTOMIZATION CONFIG
// Edit this single file to update your business name, phone, email, address,
// license number, social links, services, prices, team, packages, and copy.
// ============================================================================

export const GENERATED_IMAGES = {
  salonInterior: '/src/assets/images/hero_salon_interior_1797536871194.jpg',
  hairTransformation: '/src/assets/images/hero_hair_transformation_1797536870456.jpg',
  bridalGlam: '/src/assets/images/hero_bridal_glam_1797536870801.jpg',
  founderPortrait: '/src/assets/images/artist_portrait_founder_1797536871302.jpg',
  nailsSkincare: '/src/assets/images/nails_skincare_editorial_1797536872119.jpg',
  makeupKit: '/src/assets/images/makeup_kit_editorial_1797536873160.jpg',
} as const;

export const BRAND_CONFIG = {
  // CUSTOMIZE: Replace with your Business Name
  name: 'Aurora Beauty Studio',
  // CUSTOMIZE: Replace with your City/State and service radius
  cityState: 'Austin, TX',
  serviceArea: 'Austin, TX and surrounding areas (travel and on-location services available)',
  tagline: 'Look Good. Feel Unstoppable.',
  // CUSTOMIZE: Replace with your phone, email, Instagram handle, and studio address
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'hello@aurorabeautystudio.com',
  emailHref: 'mailto:hello@aurorabeautystudio.com',
  instagramHandle: '@aurorabeautystudio',
  address: '412 South Congress Ave, Suite 200, Austin, TX 78704',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=412+South+Congress+Ave+Suite+200+Austin+TX+78704',
  parkingInfo:
    'Complimentary 2-hour validated garage parking off Academy Drive plus convenient street-level drop-off.',
  hours: [
    { days: 'Tuesday – Saturday', time: '9:00 AM – 7:00 PM' },
    { days: 'Sunday – Monday', time: 'By Appointment Only (Bridal & Private Groups)' },
  ],
  // CUSTOMIZE: Replace with your state Cosmetology License Number
  licenseNumber: 'TX-COS-884920',
  insuranceNote: 'Licensed and Insured',
  // CUSTOMIZE: Update your social profile URLs below
  socialLinks: [
    { name: 'Instagram', url: 'https://www.instagram.com/aurorabeautystudio', handle: '@aurorabeautystudio' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@aurorabeautystudio', handle: '@aurorabeautystudio' },
    { name: 'Facebook', url: 'https://www.facebook.com/aurorabeautystudio', handle: 'Aurora Beauty Studio' },
    { name: 'Pinterest', url: 'https://www.pinterest.com/aurorabeautystudio', handle: 'Aurora Beauty' },
    { name: 'YouTube', url: 'https://www.youtube.com/@aurorabeautystudio', handle: 'Aurora Studio TV' },
    { name: 'Google Business', url: 'https://www.google.com/maps/search/?api=1&query=Aurora+Beauty+Studio+Austin+TX', handle: '5.0 Google Rating' },
    { name: 'Yelp', url: 'https://www.yelp.com/search?find_desc=Aurora+Beauty+Studio&find_loc=Austin%2C+TX', handle: 'Yelp Love Us' },
  ],
} as const;

// REQUIRED NOTICES (displayed in Footer, Booking, and Forms)
export const REQUIRED_NOTICES = {
  allergyNotice:
    'Please inform us of any allergies or skin sensitivities before your appointment. Patch tests are recommended for color, lash, and certain skin treatments.',
  cancellationNotice:
    'Cancellations require 24 hours notice. Late cancellations and no-shows may be charged a fee.',
  formHealthNotice: 'Please do not include sensitive health information in this form.',
} as const;

export const HERO_SLIDES = [
  {
    id: 'slide-salon',
    eyebrow: 'Austin, TX · Full-Service Hair, Skin, Nails & Bridal Studio',
    headline: 'Look Good. Feel Unstoppable.',
    subtext:
      'Editorial hair color, restorative facials, luxury gel manicures, and camera-ready bridal artistry inside our sunlit South Congress studio or on location.',
    image: GENERATED_IMAGES.salonInterior,
    imageAlt: 'Sunlit interior of Aurora Beauty Studio with arched backlit mirrors and velvet styling chairs',
  },
  {
    id: 'slide-hair',
    eyebrow: 'Signature Dimensional Color & Precision Cuts',
    headline: 'Luminous Color Crafted for Your Natural Movement.',
    subtext:
      'Custom lived-in balayage, glossing rituals, and bond-building treatments tailored to keep every strand glossy and healthy.',
    image: GENERATED_IMAGES.hairTransformation,
    imageAlt: 'Woman with glossy honey-caramel dimensional balayage waves in warm studio light',
  },
  {
    id: 'slide-bridal',
    eyebrow: 'On-Location Bridal Hair & Makeup Studio',
    headline: 'Timeless Bridal Glamour from First Look to Last Dance.',
    subtext:
      'Dedicated bridal trials, luxury skin prep, and calm morning-of styling for brides and bridal parties across Austin and the Texas Hill Country.',
    image: GENERATED_IMAGES.bridalGlam,
    imageAlt: 'Radiant bride with glowing skin and pearl-pinned chignon updo',
  },
] as const;

export const TRUST_POINTS = [
  'Licensed Professionals',
  'Premium Products',
  'Hygiene Certified',
  'Cruelty-Free Brands',
  '5-Star Rated',
] as const;

export type ServiceCategory =
  | 'Hair'
  | 'Nails'
  | 'Skin'
  | 'Lashes & Brows'
  | 'Waxing'
  | 'Makeup';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  durationMins: number;
  priceUsd: number;
  description: string;
  popular?: boolean;
}

export interface ServiceAddon {
  id: string;
  name: string;
  durationMins: number;
  priceUsd: number;
  appliesTo: ServiceCategory[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Hair',
  'Nails',
  'Skin',
  'Lashes & Brows',
  'Waxing',
  'Makeup',
];

export const HOME_SERVICES_OVERVIEW = [
  { title: 'Hair Cut & Style', category: 'Hair' as ServiceCategory, startingAt: '$65', summary: 'Tailored precision cuts, fringe shaping, and polished editorial finishes.' },
  { title: 'Color & Highlights', category: 'Hair' as ServiceCategory, startingAt: '$145', summary: 'Custom dimensional balayage, root melts, and glossy tonal refreshes.' },
  { title: 'Blowouts', category: 'Hair' as ServiceCategory, startingAt: '$55', summary: 'Bouncy volume, sleek silk press, or brushed-out Hollywood waves.' },
  { title: 'Keratin & Treatments', category: 'Hair' as ServiceCategory, startingAt: '$185', summary: 'Smoothing keratin infusions and bond-repair scalp rituals.' },
  { title: 'Nails', category: 'Nails' as ServiceCategory, startingAt: '$45', summary: 'Structured builder gel manicures, minimalist nail art, and spa pedicures.' },
  { title: 'Facials & Skincare', category: 'Skin' as ServiceCategory, startingAt: '$125', summary: 'Custom lymphatic sculpting, Hydra-glow facials, and LED renewal.' },
  { title: 'Lashes & Brows', category: 'Lashes & Brows' as ServiceCategory, startingAt: '$75', summary: 'Keratin lash lifts, brow lamination, and custom tinting.' },
  { title: 'Waxing', category: 'Waxing' as ServiceCategory, startingAt: '$25', summary: 'Gentle hard-wax shaping for brows, lip, and silky smooth skin.' },
  { title: 'Bridal Makeup', category: 'Makeup' as ServiceCategory, startingAt: '$250', summary: 'Long-wear, flash-friendly luxury bridal beauty with skin prep.' },
  { title: 'Event & Party Makeup', category: 'Makeup' as ServiceCategory, startingAt: '$145', summary: 'Red-carpet soft glam or editorial looks for galas, shoots, and celebrations.' },
] as const;

export const SERVICES_MENU: ServiceItem[] = [
  // HAIR
  {
    id: 'hair-womens-cut',
    category: 'Hair',
    name: "Women's Haircut & Signature Blowout",
    durationMins: 60,
    priceUsd: 65,
    description: 'Relaxing scalp cleanse, precision dry-and-wet cut, and round-brush finish.',
    popular: true,
  },
  {
    id: 'hair-signature-blowout',
    category: 'Hair',
    name: 'Signature Luxury Blowout',
    durationMins: 45,
    priceUsd: 55,
    description: 'Detoxifying wash, nourishing mask, and bouncy volume or sleek glass-hair finish.',
  },
  {
    id: 'hair-balayage',
    category: 'Hair',
    name: 'Custom Lived-In Balayage',
    durationMins: 180,
    priceUsd: 215,
    description: 'Hand-painted dimensional ribbons, custom root smudge, bond-builder, and gloss.',
    popular: true,
  },
  {
    id: 'hair-partial-highlights',
    category: 'Hair',
    name: 'Partial Foil Highlights & Gloss',
    durationMins: 135,
    priceUsd: 165,
    description: 'Brightening placement around the crown and hairline with luminous tonal glaze.',
  },
  {
    id: 'hair-single-process',
    category: 'Hair',
    name: 'All-Over Rich Gloss & Root Touch-Up',
    durationMins: 105,
    priceUsd: 145,
    description: 'Seamless grey coverage or rich brunette/copper refresh with mirror-shine gloss.',
  },
  {
    id: 'hair-keratin',
    category: 'Hair',
    name: 'Frizz-Control Keratin Smoothing',
    durationMins: 150,
    priceUsd: 265,
    description: 'Formaldehyde-free smoothing treatment lasting up to 14 weeks against humidity.',
  },

  // NAILS
  {
    id: 'nails-gel-manicure',
    category: 'Nails',
    name: 'Signature Gel Manicure',
    durationMins: 45,
    priceUsd: 45,
    description: 'Precision cuticle care, shaping, strengthening gel polish, and warm hand massage.',
    popular: true,
  },
  {
    id: 'nails-builder-gel',
    category: 'Nails',
    name: 'Structured Builder Gel (BIAB)',
    durationMins: 60,
    priceUsd: 68,
    description: 'Breathable soft-gel overlay sculpted for natural nail strength and lasting shape.',
  },
  {
    id: 'nails-spa-pedicure',
    category: 'Nails',
    name: 'Botanical Rose & Honey Pedicure',
    durationMins: 60,
    priceUsd: 65,
    description: 'Mineral soak, gentle exfoliation, callus smoothing, hot stone massage, and polish.',
  },

  // SKIN
  {
    id: 'skin-custom-glow',
    category: 'Skin',
    name: 'Aurora Custom Glass-Skin Facial',
    durationMins: 60,
    priceUsd: 135,
    description: 'Enzyme resurfacing, gentle extractions, lymphatic facial massage, and barrier mask.',
    popular: true,
  },
  {
    id: 'skin-hydraglow',
    category: 'Skin',
    name: 'Hydro-Infusion & LED Renewal Facial',
    durationMins: 75,
    priceUsd: 175,
    description: 'Vortex hydration exfoliation paired with red-light LED therapy for instant radiance.',
  },
  {
    id: 'skin-peel-ritual',
    category: 'Skin',
    name: 'Gentle Lactic Brightening Peel',
    durationMins: 45,
    priceUsd: 125,
    description: 'Zero-downtime brightening peel ideal two weeks before weddings or portraits.',
  },

  // LASHES & BROWS
  {
    id: 'lash-keratin-lift',
    category: 'Lashes & Brows',
    name: 'Keratin Lash Lift & Custom Tint',
    durationMins: 60,
    priceUsd: 95,
    description: 'Lifted, curled natural lashes conditioned with keratin and deep espresso-black tint.',
    popular: true,
  },
  {
    id: 'brow-lamination',
    category: 'Lashes & Brows',
    name: 'Brow Lamination, Sculpt & Tint',
    durationMins: 50,
    priceUsd: 85,
    description: 'Feathered, symmetrical arch styling with custom-blended tint and precision wax.',
  },
  {
    id: 'lash-classic-set',
    category: 'Lashes & Brows',
    name: 'Natural Classic Lash Extensions (Full Set)',
    durationMins: 120,
    priceUsd: 165,
    description: 'Weightless one-to-one silk lash extensions mapped to flatter your eye shape.',
  },

  // WAXING
  {
    id: 'wax-brow-design',
    category: 'Waxing',
    name: 'Signature Brow Design & Wax',
    durationMins: 20,
    priceUsd: 28,
    description: 'Custom facial mapping with ultra-gentle chamomile hard wax and cooling aloe.',
  },
  {
    id: 'wax-lip-chin',
    category: 'Waxing',
    name: 'Upper Lip & Chin Smooth Wax',
    durationMins: 20,
    priceUsd: 25,
    description: 'Low-temperature soothing cream wax formulated for delicate facial skin.',
  },
  {
    id: 'wax-brazilian',
    category: 'Waxing',
    name: 'Luxury Brazilian Hard Wax',
    durationMins: 40,
    priceUsd: 72,
    description: 'Hygienic, single-dip sensitive-skin wax technique for smooth comfort.',
  },

  // MAKEUP
  {
    id: 'makeup-bridal',
    category: 'Makeup',
    name: 'Luxury Bridal Makeup Application',
    durationMins: 90,
    priceUsd: 250,
    description: 'Skin-prep hydration, waterproof airbrush-finish complexion, and individual faux lashes.',
    popular: true,
  },
  {
    id: 'makeup-event-glam',
    category: 'Makeup',
    name: 'Soft Glam Event & Photo Makeup',
    durationMins: 60,
    priceUsd: 145,
    description: 'Long-wear luminous makeup tailored for galas, engagements, and brand shoots.',
  },
  {
    id: 'makeup-lesson',
    category: 'Makeup',
    name: '1-on-1 Everyday Bag Edit & Lesson',
    durationMins: 90,
    priceUsd: 180,
    description: 'Hands-on private lesson reviewing your personal kit and custom daily look.',
  },
];

export const SERVICE_ADDONS: ServiceAddon[] = [
  { id: 'addon-bond', name: 'Olaplex Bond-Building Elixir', durationMins: 15, priceUsd: 35, appliesTo: ['Hair'] },
  { id: 'addon-scalp', name: 'Rosemary Oil Detox Scalp Massage', durationMins: 15, priceUsd: 25, appliesTo: ['Hair'] },
  { id: 'addon-nail-art', name: 'Minimalist French or Chrome Art', durationMins: 15, priceUsd: 18, appliesTo: ['Nails'] },
  { id: 'addon-dermaplane', name: 'Gentle Dermaplaning Polish', durationMins: 20, priceUsd: 45, appliesTo: ['Skin'] },
  { id: 'addon-lashes', name: 'Individual Silk Cluster Lashes', durationMins: 15, priceUsd: 25, appliesTo: ['Makeup'] },
];

export interface Stylist {
  id: string;
  slug: string;
  name: string;
  role: string;
  specialties: string[];
  experienceYears: number;
  license: string;
  bio: string;
  philosophy: string;
  image: string;
  portfolioSamples: string[];
}

export const STYLISTS: Stylist[] = [
  {
    id: 'elena-vance',
    slug: 'elena-vance',
    name: 'Elena Vance',
    role: 'Founder & Master Colorist',
    specialties: ['Dimensional Balayage', 'Color Correction', 'Bridal Styling'],
    experienceYears: 12,
    license: 'TX-COS-884920',
    bio: 'Trained in New York and Austin, Elena founded Aurora Beauty Studio to combine editorial precision with warm Texas hospitality. She specializes in seamless, sun-kissed color that grows out gracefully for months.',
    philosophy: 'Great hair should never feel high-maintenance—it should move effortlessly with your life.',
    image: GENERATED_IMAGES.founderPortrait,
    portfolioSamples: [GENERATED_IMAGES.hairTransformation, GENERATED_IMAGES.salonInterior, GENERATED_IMAGES.bridalGlam],
  },
  {
    id: 'camille-laurent',
    slug: 'camille-laurent',
    name: 'Camille Laurent',
    role: 'Lead Bridal & Editorial Makeup Artist',
    specialties: ['Bridal Soft Glam', 'Airbrush Complexion', 'Mature Skin Artistry'],
    experienceYears: 9,
    license: 'TX-EST-771204',
    bio: 'With nine years backstage at fashion shows and luxury destination weddings across the US, Camille is known for radiant, weightless skin finishes that look natural in person and luminous on camera.',
    philosophy: 'Makeup is at its best when people compliment your skin, not your foundation.',
    image: GENERATED_IMAGES.bridalGlam,
    portfolioSamples: [GENERATED_IMAGES.bridalGlam, GENERATED_IMAGES.makeupKit, GENERATED_IMAGES.hairTransformation],
  },
  {
    id: 'sofia-mendoza',
    slug: 'sofia-mendoza',
    name: 'Sofia Mendoza',
    role: 'Senior Esthetician & Lash Specialist',
    specialties: ['Glass-Skin Facials', 'Lymphatic Sculpting', 'Keratin Lash Lifts'],
    experienceYears: 8,
    license: 'TX-EST-659318',
    bio: 'Sofia blends clinical barrier-repair skincare with soothing holistic facial massage. Clients book her months ahead for pre-event skin prep and effortless lifted lashes.',
    philosophy: 'Healthy, hydrated skin is the finest canvas in beauty.',
    image: GENERATED_IMAGES.nailsSkincare,
    portfolioSamples: [GENERATED_IMAGES.nailsSkincare, GENERATED_IMAGES.salonInterior],
  },
  {
    id: 'nina-park',
    slug: 'nina-park',
    name: 'Nina Park',
    role: 'Master Nail Artist & Brow Designer',
    specialties: ['Structured Builder Gel', 'Minimalist Bridal Nails', 'Brow Lamination'],
    experienceYears: 7,
    license: 'TX-MAN-519042',
    bio: 'Nina brings Japanese-inspired structured gel artistry and ultra-clean cuticle work to Austin, helping clients grow strong natural nails with sheer, editorial finishes.',
    philosophy: 'Refined details at your fingertips elevate every gesture.',
    image: GENERATED_IMAGES.hairTransformation,
    portfolioSamples: [GENERATED_IMAGES.nailsSkincare, GENERATED_IMAGES.makeupKit],
  },
];

export const PACKAGES = [
  {
    id: 'pkg-bridal',
    name: 'The Signature Bridal Experience',
    subtitle: 'Full Bride Hair & Makeup + Preview Trial',
    priceUsd: 540,
    savingsText: 'Save $65 vs. individual booking',
    includes: [
      '90-minute Hair & Makeup Preview Trial in studio',
      'Day-of Luxury Bridal Makeup with skin prep & faux lashes',
      'Day-of Textured Chignon or Hollywood Waves Styling',
      'Touch-up lip & blotting kit for your reception clutch',
    ],
    featured: true,
  },
  {
    id: 'pkg-glam-day',
    name: 'The Red-Carpet Glam Day',
    subtitle: 'Event Blowout + Soft Glam + Gel Manicure',
    priceUsd: 225,
    savingsText: 'Save $20 package rate',
    includes: [
      'Signature Luxury Blowout with bond-repair gloss',
      'Soft Glam Event Makeup with individual cluster lashes',
      'Signature Gel Manicure in sheer nude or classic crimson',
    ],
    featured: false,
  },
  {
    id: 'pkg-pamper',
    name: 'The Weekend Pamper Ritual',
    subtitle: 'Glass-Skin Facial + Builder Gel + Botanical Pedicure',
    priceUsd: 245,
    savingsText: 'Save $23 package rate',
    includes: [
      '60-minute Aurora Custom Glass-Skin Facial',
      'Structured Builder Gel (BIAB) Manicure',
      'Botanical Rose & Honey Spa Pedicure with hot stones',
    ],
    featured: false,
  },
] as const;

export const MEMBERSHIPS = [
  {
    id: 'tier-glow',
    name: 'Glow Membership',
    monthlyUsd: 119,
    summary: 'Ideal for monthly skin or lash maintenance.',
    perks: [
      '1 Signature Facial or Keratin Lash Lift monthly',
      '10% off all additional Hair, Nail & Retail items',
      'Rollover unused credit for up to 60 days',
      'Priority weekend waitlist access',
    ],
    highlight: false,
  },
  {
    id: 'tier-shine',
    name: 'Shine Membership',
    monthlyUsd: 189,
    summary: 'Our most popular ritual for effortless polish.',
    perks: [
      '2 Signature Blowouts + 1 Signature Gel Manicure monthly',
      '15% off all Dimensional Color & Skincare add-ons',
      'Complimentary Bond-Building Elixir once per quarter',
      '48-hour priority booking window before public release',
    ],
    highlight: true,
  },
  {
    id: 'tier-vip',
    name: 'VIP Atelier Club',
    monthlyUsd: 329,
    summary: 'All-access luxury care across hair, skin, nails, and events.',
    perks: [
      '1 Custom Facial + 2 Blowouts + 1 Builder Gel & Spa Pedicure monthly',
      '20% off all Color, Keratin, Makeup & Retail products',
      '1 complimentary Event Glam Makeup session every 6 months',
      'Dedicated concierge scheduling & guest pass privileges',
    ],
    highlight: false,
  },
] as const;

export const PARTNER_BRANDS = [
  { name: 'Oribe', category: 'Luxury Hair Care' },
  { name: 'Olaplex', category: 'Bond Repair' },
  { name: 'Kevin Murphy', category: 'Cruelty-Free Color' },
  { name: 'Biologique Recherche', category: 'Clinical Skin' },
  { name: 'Hourglass', category: 'Vegan Artistry' },
  { name: 'Bio Sculpture', category: 'Non-Toxic Gel' },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'Skilled Licensed Artists',
    detail: 'Every stylist, esthetician, and nail specialist holds active Texas licensing and completes quarterly masterclasses.',
  },
  {
    title: 'Premium & Cruelty-Free Formulas',
    detail: 'Ammonia-free glosses, vegan complexion staples, and non-toxic HEMA-free builder gels gentle on hair, skin, and nails.',
  },
  {
    title: 'Hospital-Grade Sanitation',
    detail: 'Medical-autoclave sterilized metal implements, single-use files, and fresh linens sanitized between every appointment.',
  },
  {
    title: 'Unrushed Boutique Atmosphere',
    detail: 'Warm sunlit arches, herbal botanical teas, and acoustic calm designed so your appointment feels like a restorative retreat.',
  },
] as const;

export const IMPACT_COUNTERS = [
  { label: 'Happy Clients Served', target: 4800, suffix: '+' },
  { label: 'Verified 5-Star Reviews', target: 640, suffix: '+' },
  { label: 'Years Combined Experience', target: 36, suffix: '+' },
  { label: 'Brides Styled', target: 390, suffix: '+' },
] as const;

export interface TestimonialItem {
  id: string;
  clientName: string;
  service: string;
  platform: 'Google' | 'Yelp' | 'The Knot';
  rating: number;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    clientName: 'Hannah Mitchell',
    service: 'Bridal Hair & Makeup',
    platform: 'Google',
    rating: 5,
    quote:
      'Camille and Elena arrived right on schedule at our Hill Country venue and kept all eight bridesmaids completely relaxed. My skin looked luminous from our 2 PM portraits straight through our midnight sparkler exit.',
    outcome: '10-hour tear-proof bridal glam',
  },
  {
    id: 'rev-2',
    clientName: 'Rachel Torres',
    service: 'Custom Lived-In Balayage',
    platform: 'Yelp',
    rating: 5,
    quote:
      'After years of brassy highlights elsewhere, Elena listened carefully and painted the softest caramel dimension. Four months later it still looks intentional and effortless.',
    outcome: '4+ months seamless grow-out',
  },
  {
    id: 'rev-3',
    clientName: 'Brianna Coleman',
    service: 'Glass-Skin Facial & Builder Gel',
    platform: 'Google',
    rating: 5,
    quote:
      'The cleanest, brightest salon in South Austin. Sofia cleared my pre-wedding dehydration in two visits, and Nina saved my peeling nails with her milky-nude builder gel.',
    outcome: 'Healthy natural nail growth in 6 weeks',
  },
  {
    id: 'rev-4',
    clientName: 'Lauren Whitfield',
    service: 'Event Soft Glam & Blowout',
    platform: 'The Knot',
    rating: 5,
    quote:
      'Booked the Red-Carpet Glam Day before our rehearsal dinner. Walking into Aurora feels like stepping into a calm sunlit sanctuary with zero salon chaos.',
    outcome: 'Ready in 2 hours total',
  },
];

export type GalleryCategory = 'Hair Color' | 'Cuts' | 'Nails' | 'Skin' | 'Lashes' | 'Makeup';

export interface GalleryTransformation {
  id: string;
  title: string;
  category: GalleryCategory;
  stylist: string;
  duration: string;
  notes: string;
  afterImage: string;
  beforeImage: string;
  beforeFilterCss: string;
}

export const GALLERY_TRANSFORMATIONS: GalleryTransformation[] = [
  {
    id: 'gal-1',
    title: 'Honey Caramel Dimensional Balayage',
    category: 'Hair Color',
    stylist: 'Elena Vance',
    duration: '3 hrs',
    notes: 'Lifted faded box dye into warm ribbons with an ammonia-free champagne gloss.',
    afterImage: GENERATED_IMAGES.hairTransformation,
    beforeImage: GENERATED_IMAGES.hairTransformation,
    beforeFilterCss: 'grayscale(38%) brightness(0.84) contrast(0.92) saturate(0.6)',
  },
  {
    id: 'gal-2',
    title: 'Timeless Chignon & Dewy Bridal Glow',
    category: 'Makeup',
    stylist: 'Camille Laurent',
    duration: '2.5 hrs',
    notes: 'Hydrating barrier skin prep, airbrush complexion, and hand-pinned pearl updo.',
    afterImage: GENERATED_IMAGES.bridalGlam,
    beforeImage: GENERATED_IMAGES.bridalGlam,
    beforeFilterCss: 'brightness(0.88) saturate(0.55) contrast(0.88)',
  },
  {
    id: 'gal-3',
    title: 'Milky Almond BIAB & Glass-Skin Prep',
    category: 'Nails',
    stylist: 'Nina Park',
    duration: '1 hr',
    notes: 'Repaired brittle nails with a sheer soft-gel overlay and dry cuticle refinement.',
    afterImage: GENERATED_IMAGES.nailsSkincare,
    beforeImage: GENERATED_IMAGES.nailsSkincare,
    beforeFilterCss: 'grayscale(45%) brightness(0.86) contrast(0.9)',
  },
  {
    id: 'gal-4',
    title: 'Textured Collarbone Lob & Face-Framing',
    category: 'Cuts',
    stylist: 'Elena Vance',
    duration: '1 hr',
    notes: 'Removed heavy ends for effortless natural wave movement and glossy shine.',
    afterImage: GENERATED_IMAGES.founderPortrait,
    beforeImage: GENERATED_IMAGES.founderPortrait,
    beforeFilterCss: 'brightness(0.85) saturate(0.65) contrast(0.9)',
  },
  {
    id: 'gal-5',
    title: 'Lymphatic Barrier Facial Renewal',
    category: 'Skin',
    stylist: 'Sofia Mendoza',
    duration: '1 hr 15 min',
    notes: 'Gentle enzyme polish and LED light therapy visibly calmed redness before portraits.',
    afterImage: GENERATED_IMAGES.nailsSkincare,
    beforeImage: GENERATED_IMAGES.nailsSkincare,
    beforeFilterCss: 'sepia(25%) brightness(0.82) contrast(0.95)',
  },
  {
    id: 'gal-6',
    title: 'Keratin Lash Lift & Velvet Rose Glam',
    category: 'Lashes',
    stylist: 'Sofia Mendoza',
    duration: '1 hr',
    notes: 'Curled natural lashes paired with custom rose-nude velvet lip and sculpted brows.',
    afterImage: GENERATED_IMAGES.makeupKit,
    beforeImage: GENERATED_IMAGES.makeupKit,
    beforeFilterCss: 'grayscale(35%) brightness(0.85)',
  },
];

export type PortfolioFilter =
  | 'All'
  | 'Bridal'
  | 'Glam'
  | 'Natural'
  | 'Editorial'
  | 'Special Effects'
  | 'Mature Skin';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioFilter, 'All'>;
  artist: string;
  skinFocus: string;
  keyProducts: string;
  image: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Hill Country Estate Soft Bridal',
    category: 'Bridal',
    artist: 'Camille Laurent',
    skinFocus: 'Luminous satin finish, waterproof under-eye set',
    keyProducts: 'Hourglass Veil Primer, Rose-Nude Velvet Lip',
    image: GENERATED_IMAGES.bridalGlam,
  },
  {
    id: 'port-2',
    title: 'Golden Hour Campaign Waves & Bronze',
    category: 'Glam',
    artist: 'Camille Laurent',
    skinFocus: 'Sun-lit bronzed cheekbones & sculpted brown liner',
    keyProducts: 'Liquid Silk Luminizer, Espresso Kajal',
    image: GENERATED_IMAGES.hairTransformation,
  },
  {
    id: 'port-3',
    title: 'Minimalist Clean-Girl Skin & Brow',
    category: 'Natural',
    artist: 'Sofia Mendoza',
    skinFocus: 'No-makeup makeup with peptide serum glow',
    keyProducts: 'Sheer Skin Tint, Feather Brow Gel',
    image: GENERATED_IMAGES.founderPortrait,
  },
  {
    id: 'port-4',
    title: 'Studio Vanity — Velvet & Sable Study',
    category: 'Editorial',
    artist: 'Camille Laurent',
    skinFocus: 'High-pigment satin shadows & velvet matte lip',
    keyProducts: 'Orchid Matte Lip, Champagne Shimmer Veil',
    image: GENERATED_IMAGES.makeupKit,
  },
  {
    id: 'port-5',
    title: 'Gilded Pearl & Gloss Architectural Look',
    category: 'Special Effects',
    artist: 'Camille Laurent',
    skinFocus: 'Hand-placed micro pearls & editorial glass lid',
    keyProducts: 'Clear Editorial Balm, Micro-Pearl Embellishments',
    image: GENERATED_IMAGES.bridalGlam,
  },
  {
    id: 'port-6',
    title: 'Mother-of-the-Bride Radiance Lift',
    category: 'Mature Skin',
    artist: 'Camille Laurent',
    skinFocus: 'Crease-resistant cream blush & hydrating serum base',
    keyProducts: 'Hyaluronic Prep Elixir, Soft Taupe Satin Shadow',
    image: GENERATED_IMAGES.nailsSkincare,
  },
];

export interface ShopProduct {
  id: string;
  name: string;
  brand: string;
  category: 'Hair Care' | 'Skin Care' | 'Makeup' | 'Tools';
  priceUsd: number;
  size: string;
  description: string;
  benefits: string[];
  image: string;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'prod-1',
    name: 'Luminous Silk Hair Serum',
    brand: 'Oribe',
    category: 'Hair Care',
    priceUsd: 54,
    size: '1.7 fl oz',
    description: 'Weightless camellia and argan oil elixir that seals split ends and protects against 450°F heat styling.',
    benefits: ['Heat protection up to 450°F', 'Zero greasy residue', 'Color-safe & vegan'],
    image: GENERATED_IMAGES.nailsSkincare,
  },
  {
    id: 'prod-2',
    name: 'Barrier Dew Peptide Serum',
    brand: 'Aurora Botanicals',
    category: 'Skin Care',
    priceUsd: 68,
    size: '1.0 fl oz',
    description: 'Our studio favorite pre-makeup hydrating serum infused with niacinamide, ceramides, and squalane.',
    benefits: ['Plumps fine dehydration lines', 'Calms visible redness', 'Fragrance-free formula'],
    image: GENERATED_IMAGES.nailsSkincare,
  },
  {
    id: 'prod-3',
    name: 'Velvet Rose-Nude Lip Trio',
    brand: 'Hourglass x Aurora',
    category: 'Makeup',
    priceUsd: 58,
    size: '3 × 0.12 oz',
    description: 'Three universally flattering neutral rose, spiced cocoa, and soft orchid satin-matte lipsticks.',
    benefits: ['Cruelty-free & paraben-free', '8-hour comfortable wear', 'Curated for bridal kits'],
    image: GENERATED_IMAGES.makeupKit,
  },
  {
    id: 'prod-4',
    name: 'Artisan 7-Piece Sable Brush Set',
    brand: 'Aurora Pro Tools',
    category: 'Tools',
    priceUsd: 92,
    size: '7 Brushes + Linen Roll',
    description: 'Ultra-soft vegan taklon bristles mounted on weighted walnut handles for seamless foundation and eye blending.',
    benefits: ['100% cruelty-free synthetic fibers', 'Includes travel linen wrap', 'Salon-grade brass ferrules'],
    image: GENERATED_IMAGES.makeupKit,
  },
  {
    id: 'prod-5',
    name: 'Bond-Repair Moisture Mask',
    brand: 'Olaplex',
    category: 'Hair Care',
    priceUsd: 42,
    size: '6.7 fl oz',
    description: 'Weekly salon-strength moisture mask formulated to restore elasticity to highlighted and heat-styled hair.',
    benefits: ['Deeply hydrates in 10 mins', 'Strengthens disulfide bonds', 'Sulfate-free'],
    image: GENERATED_IMAGES.hairTransformation,
  },
  {
    id: 'prod-6',
    name: 'Clarity Honey Enzyme Balm',
    brand: 'Aurora Botanicals',
    category: 'Skin Care',
    priceUsd: 48,
    size: '1.7 oz',
    description: 'Soothing overnight restorative balm with colloidal oat and botanical honey extract.',
    benefits: ['Ideal post-peel recovery', 'Seals in evening hydration', 'Non-comedogenic'],
    image: GENERATED_IMAGES.nailsSkincare,
  },
];

export const WORKSHOPS = [
  {
    id: 'ws-masterclass',
    title: 'Pro Editorial & Bridal Makeup Masterclass',
    date: 'Saturday, January 24, 2027 · 10:00 AM – 3:00 PM',
    instructor: 'Camille Laurent',
    priceUsd: 295,
    seatsLeft: 4,
    summary: 'Deep dive into long-wear skin prep, flash-proof setting, diverse skin undertones, and kit hygiene for aspiring pros.',
  },
  {
    id: 'ws-self-makeup',
    title: 'Everyday Radiant Self-Makeup Lesson',
    date: 'Sunday, February 7, 2027 · 11:00 AM – 1:30 PM',
    instructor: 'Camille Laurent',
    priceUsd: 125,
    seatsLeft: 6,
    summary: 'Bring your own makeup bag and learn a 10-minute morning complexion routine plus an effortless evening transition.',
  },
  {
    id: 'ws-hair-styling',
    title: 'Signature Blowout & Soft Waves Workshop',
    date: 'Sunday, February 21, 2027 · 1:00 PM – 3:30 PM',
    instructor: 'Elena Vance',
    priceUsd: 110,
    seatsLeft: 5,
    summary: 'Master round-brush volume, heat-safe curling iron angles, and pinning frizz-free texture that lasts three days.',
  },
  {
    id: 'ws-bridal-course',
    title: '2-Day Bridal Beauty Business & Styling Intensive',
    date: 'March 14–15, 2027 · 9:30 AM – 4:00 PM',
    instructor: 'Elena Vance & Camille Laurent',
    priceUsd: 580,
    seatsLeft: 3,
    summary: 'Complete bridal timeline management, contracts, trial consultations, and live model hair + makeup execution.',
  },
] as const;

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-make-dimensional-balayage-last-16-weeks',
    title: 'How to Make Dimensional Balayage Last 16 Weeks Between Salon Visits',
    category: 'Hair Care',
    readTime: '4 min read',
    date: 'December 2026',
    author: 'Elena Vance',
    excerpt: 'Three simple wash-day habits and toning rituals that keep honey and caramel ribbons bright without brassiness.',
    image: GENERATED_IMAGES.hairTransformation,
    sections: [
      {
        heading: '1. Switch to Lukewarm Water & Sulfate-Free Cleansers',
        body: 'Hot shower water lifts the hair cuticle and accelerates gloss fade. Washing with lukewarm water and a gentle, pH-balanced cleanser preserves your toner vibrancy for weeks longer.',
      },
      {
        heading: '2. Schedule a 30-Minute Gloss Refresh at Week 8',
        body: 'You rarely need a full lightening session every two months. A quick demi-permanent glaze restores mirror shine, neutralizes warmth, and protects delicate ends.',
      },
      {
        heading: '3. Never Skip Heat Protectant Before Blow-Drying',
        body: 'Thermal tools above 365°F oxidize toner molecules on contact. Apply a lightweight serum on damp hair before round-brushing and keep irons below 350°F.',
      },
    ],
  },
  {
    slug: '6-month-bridal-skin-and-hair-prep-timeline',
    title: 'The Ideal 6-Month Bridal Skin & Hair Prep Timeline',
    category: 'Bridal Beauty',
    readTime: '5 min read',
    date: 'November 2026',
    author: 'Camille Laurent & Sofia Mendoza',
    excerpt: 'When to schedule your bridal trial, gloss refresh, brow lamination, and final hydrating facial for calm wedding-week radiance.',
    image: GENERATED_IMAGES.bridalGlam,
    sections: [
      {
        heading: '3–6 Months Out: Establish Barrier Consistency',
        body: 'Begin monthly gentle facials and avoid introducing harsh active retinoids within 60 days of the wedding. Lock in your bridal hair and makeup trial date early.',
      },
      {
        heading: '2 Weeks Out: Final Color Gloss & Trim',
        body: 'Fresh color settles into its richest tone after two washes, and a light dust trim keeps curls crisp without sacrificing length for your updo.',
      },
      {
        heading: '2–3 Days Out: Nails, Brows & Hydration',
        body: 'Book your structured gel manicure, pedicure, and gentle brow cleanup 48 hours ahead so skin is completely calm and manicure edges stay flawless.',
      },
    ],
  },
  {
    slug: 'glass-skin-prep-before-event-makeup',
    title: 'Why Glass-Skin Prep Is the Secret Behind Crease-Free Event Makeup',
    category: 'Skincare & Makeup',
    readTime: '3 min read',
    date: 'October 2026',
    author: 'Sofia Mendoza',
    excerpt: 'Learn how layered hydration replaces heavy powder for makeup that stays supple through Texas humidity and flash photography.',
    image: GENERATED_IMAGES.nailsSkincare,
    sections: [
      {
        heading: 'Hydration Grips Better Than Heavy Primer',
        body: 'When skin is dehydrated, it pulls moisture out of foundation—causing separation around the nose and smile lines. Layering a peptide serum and barrier cream allows sheer complexion coverage to melt in seamlessly.',
      },
      {
        heading: 'Targeted Setting Over Full-Face Powder',
        body: 'Keep luminosity across the high points of the cheekbones while setting only the T-zone and under-eyes with an ultra-fine translucent puff.',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Policies',
    question: 'What is your cancellation and late arrival policy?',
    answer:
      'Cancellations require 24 hours notice. Late cancellations and no-shows may be charged a fee (up to 50% of the reserved service). Please arrive 10 minutes early; arrivals more than 15 minutes late may need to be shortened or rescheduled so the next guest is not delayed.',
  },
  {
    category: 'Policies',
    question: 'Do you require a booking deposit?',
    answer:
      'Yes—color transformations, keratin treatments, lash sets, and bridal reservations require a card on file or a 25% reservation deposit applied directly toward your final service total.',
  },
  {
    category: 'Safety & Allergies',
    question: 'Should I request a patch test for color, lashes, or skincare?',
    answer:
      'Please inform us of any allergies or skin sensitivities before your appointment. Patch tests are recommended for color, lash, and certain skin treatments—especially if you have reactive skin or are trying a new formula. Complimentary 10-minute patch tests are available at least 48 hours before your visit.',
  },
  {
    category: 'Bridal',
    question: 'When should I book my bridal trial and what should I bring?',
    answer:
      'We recommend booking your bridal preview trial 6 to 12 weeks before your wedding date. Wear a white or ivory top with a neckline similar to your gown, and bring any veil, pearl hairpins, or inspiration photos you love.',
  },
  {
    category: 'Preparation',
    question: 'How should I arrive for hair color, blowouts, or makeup?',
    answer:
      'For balayage or color, arrive with clean, dry hair washed within the past 24 hours and free of heavy dry shampoo or root cover sprays. For makeup appointments, arrive with a freshly cleansed, lightly moisturized face.',
  },
  {
    category: 'Hygiene',
    question: 'What hygiene and sanitation standards do you follow?',
    answer:
      'Every non-porous metal tool is sanitized in an EPA-registered disinfectant and sealed after autoclave sterilization. Nail files, buffers, and mascara wands are strictly single-use, and makeup brushes are deep-cleaned and sanitized between every client.',
  },
  {
    category: 'Payments',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major US credit and debit cards (Visa, Mastercard, American Express, Discover), Apple Pay, and Aurora Beauty Studio gift cards. Gratuity may be added by card or cash.',
  },
];

export const CAREER_OPENINGS = [
  {
    id: 'job-stylist',
    title: 'Licensed Hair Stylist & Colorist',
    type: 'Full-Time Commission or Suite Hybrid',
    requirements: 'Active Texas Cosmetology License, 2+ years behind-the-chair balayage & cutting experience.',
  },
  {
    id: 'job-nail',
    title: 'Structured Gel Nail Artist',
    type: 'Full-Time / Part-Time',
    requirements: 'Active Texas Manicurist or Cosmetology License, passion for minimalist art and clean cuticle care.',
  },
  {
    id: 'job-esthetician',
    title: 'Holistic & Clinical Esthetician',
    type: 'Part-Time Leading to Full-Time',
    requirements: 'Active Texas Esthetician License, experience with facial massage, peels, and lash lifts.',
  },
  {
    id: 'job-mua',
    title: 'Bridal & Event Makeup Artist (On-Location)',
    type: 'Weekend & Seasonal Events',
    requirements: 'Curated sanitary pro kit, strong portfolio across diverse skin tones, reliable Austin-area travel.',
  },
  {
    id: 'job-concierge',
    title: 'Salon Concierge & Guest Experience Coordinator',
    type: 'Tue–Sat Front Desk',
    requirements: 'Warm hospitality mindset, scheduling organization, and love for beauty culture.',
  },
] as const;

export const BRIDAL_TIMELINE_STEPS = [
  { timeframe: '9–12 Months Before', task: 'Reserve your wedding date with our bridal coordinator and lock in your party headcount.' },
  { timeframe: '6 Months Before', task: 'Begin monthly hydrating facials and consistent scalp/hair masks for peak shine.' },
  { timeframe: '3 Months Before', task: 'Schedule your 90-minute Bridal Hair & Makeup Preview Trial in our Austin studio.' },
  { timeframe: '4 Weeks Before', task: 'Finalize your morning-of getting-ready schedule and share with your wedding planner.' },
  { timeframe: '2 Weeks Before', task: 'Complete final hair gloss refresh, subtle trim, and lash lift or extension fill.' },
  { timeframe: '2 Days Before', task: 'Enjoy your structured gel manicure, botanical pedicure, and gentle brow shaping.' },
  { timeframe: 'Wedding Morning', task: 'Wash & dry hair the night before (no flat-iron), cleanse face, slip into button-down attire, and relax!' },
] as const;

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'What occasion or goal brings you to the studio?',
    options: [
      { label: 'Effortless sun-kissed hair refresh that grows out seamlessly', value: 'balayage-glow' as const },
      { label: 'Upcoming wedding, engagement portraits, or black-tie event', value: 'bridal-soft-glam' as const },
      { label: 'Resetting dull, dehydrated skin with luminous glow', value: 'glass-skin-ritual' as const },
      { label: 'Polished signature haircut, sleek blowout, and manicured hands', value: 'editorial-precision' as const },
    ],
  },
  {
    id: 'q2',
    question: 'How would you describe your ideal beauty aesthetic?',
    options: [
      { label: 'Warm honey tones, soft waves, and sun-lit dimension', value: 'balayage-glow' as const },
      { label: 'Romantic soft glam, dewy cheekbones, and pearl accents', value: 'bridal-soft-glam' as const },
      { label: 'Fresh, bare-faced radiance with minimal makeup needed', value: 'glass-skin-ritual' as const },
      { label: 'Sharp, glossy, modern editorial minimalism', value: 'editorial-precision' as const },
    ],
  },
  {
    id: 'q3',
    question: 'How much time do you enjoy spending on daily styling?',
    options: [
      { label: '10 minutes—I love air-drying or quick second-day waves', value: 'balayage-glow' as const },
      { label: 'I want an artist to handle everything for a major milestone', value: 'bridal-soft-glam' as const },
      { label: 'I prefer investing in morning/evening skincare over makeup', value: 'glass-skin-ritual' as const },
      { label: '15–20 minutes for crisp polish from head to fingertips', value: 'editorial-precision' as const },
    ],
  },
];

export const QUIZ_RESULTS = {
  'balayage-glow': {
    title: 'Sun-Lit Dimensional Balayage',
    serviceId: 'hair-balayage',
    summary: 'Warm, hand-painted caramel or honey ribbons paired with a bond-building gloss so your hair stays radiant for 12–16 weeks.',
    recommendedStylist: 'Elena Vance',
  },
  'bridal-soft-glam': {
    title: 'Romantic Soft Glam & Bridal Styling',
    serviceId: 'makeup-bridal',
    summary: 'Long-wear, breathable complexion prep paired with romantic velvet-rose lips and textured editorial waves or a pearl chignon.',
    recommendedStylist: 'Camille Laurent',
  },
  'glass-skin-ritual': {
    title: 'Aurora Glass-Skin & Keratin Lash Ritual',
    serviceId: 'skin-custom-glow',
    summary: 'Gentle enzyme resurfacing, lymphatic sculpting, and a keratin lash lift so you wake up glowing without heavy makeup.',
    recommendedStylist: 'Sofia Mendoza',
  },
  'editorial-precision': {
    title: 'Precision Cut, Gloss Blowout & Builder Gel',
    serviceId: 'hair-womens-cut',
    summary: 'A tailored precision cut with a sleek blowout and milky-nude structured gel manicure for timeless everyday polish.',
    recommendedStylist: 'Nina Park',
  },
} as const;
