import type { ThemeKey } from './themes';

export interface ShopHoursRow {
  days: string;
  time: string;
  note?: string;
}

export interface ServiceItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  turnaround: string;
  warrantyNote: string;
  idealFor: string;
  badgeMetric: string;
  coverage: string[];
  processSteps: {
    step: string;
    detail: string;
  }[];
}

export interface ClaimStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface BeforeAfterCase {
  id: string;
  category: 'Bumper & Collision' | 'Paint Refinishing' | 'Dent & Hail';
  title: string;
  vehicle: string;
  turnaround: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  repairNotes: string;
  scopeTags: string[];
  insurerNote: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  vehicle: string;
  service: string;
  rating: number;
  dateLabel: string;
  quote: string;
  source: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ShopPreset {
  id: string;
  label: string;
  shopName: string;
  shortMark: string;
  city: string;
  state: string;
  zip: string;
  addressLine1: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  theme: ThemeKey;
  regionLabel: string;
}

export interface ShopConfig {
  theme: ThemeKey;
  brand: {
    shopName: string;
    shortMark: string;
    tagline: string;
    foundedYear: number;
    ratingScore: string;
    reviewCount: string;
    vehiclesRestored: string;
    certifications: string[];
    warrantyHeadline: string;
    warrantySummary: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    addressLine1: string;
    city: string;
    state: string;
    zip: string;
    regionLabel: string;
    hours: ShopHoursRow[];
    towingNote: string;
    rentalPartnerNote: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    trustHighlights: {
      label: string;
      sublabel: string;
    }[];
    showcaseImage: string;
    bayStatusLabel: string;
  };
  services: ServiceItem[];
  insuranceCarriers: string[];
  claimSteps: ClaimStep[];
  customerRights: {
    title: string;
    summary: string;
    bullets: string[];
  };
  beforeAfterCases: BeforeAfterCase[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
}

export const SAMPLE_SHOP_PRESETS: ShopPreset[] = [
  {
    id: 'advance-plano',
    label: 'Plano, TX — Crimson',
    shopName: 'Precision Auto Collision',
    shortMark: 'PAC',
    city: 'Plano',
    state: 'TX',
    zip: '75074',
    addressLine1: '1840 Industrial Pkwy, Suite 100',
    phoneDisplay: '(469) 555-0194',
    phoneHref: 'tel:+14695550194',
    email: 'estimates@precisionautocollision.com',
    theme: 'crimson-carbon',
    regionLabel: 'Serving Plano, Frisco, Allen & North Dallas',
  },
  {
    id: 'midwest-columbus',
    label: 'Columbus, OH — Amber',
    shopName: 'Buckeye Body & Frame',
    shortMark: 'BBF',
    city: 'Columbus',
    state: 'OH',
    zip: '43228',
    addressLine1: '4215 Westbelt Drive',
    phoneDisplay: '(614) 555-0148',
    phoneHref: 'tel:+16145550148',
    email: 'service@buckeyebodyframe.com',
    theme: 'amber-steel',
    regionLabel: 'Serving Columbus, Dublin, Hilliard & Grove City',
  },
  {
    id: 'pnw-bellevue',
    label: 'Bellevue, WA — Blueprint',
    shopName: 'Cascade Collision Works',
    shortMark: 'CCW',
    city: 'Bellevue',
    state: 'WA',
    zip: '98005',
    addressLine1: '13210 NE 20th Street',
    phoneDisplay: '(425) 555-0172',
    phoneHref: 'tel:+14255550172',
    email: 'care@cascadecollisionworks.com',
    theme: 'cobalt-blueprint',
    regionLabel: 'Serving Bellevue, Kirkland, Redmond & Eastside',
  },
];

export const DEFAULT_SHOP_CONFIG: ShopConfig = {
  theme: 'crimson-carbon',
  brand: {
    shopName: 'Precision Auto Collision',
    shortMark: 'PAC',
    tagline: 'Factory-Spec Collision Repair, Refinishing & ADAS Restoration',
    foundedYear: 2004,
    ratingScore: '4.9',
    reviewCount: '640+',
    vehiclesRestored: '18,500+',
    certifications: [
      'I-CAR Gold Class',
      'ASE Master Collision',
      'PPG Waterborne Certified',
      'OEM Repair Procedures',
    ],
    warrantyHeadline: 'Limited Lifetime Workmanship & Paint Warranty',
    warrantySummary:
      'Every structural repair, panel alignment, and clearcoat finish is backed for as long as you own your vehicle.',
  },
  contact: {
    phoneDisplay: '(469) 555-0194',
    phoneHref: 'tel:+14695550194',
    email: 'estimates@precisionautocollision.com',
    addressLine1: '1840 Industrial Pkwy, Suite 100',
    city: 'Plano',
    state: 'TX',
    zip: '75074',
    regionLabel: 'Serving Plano, Frisco, Allen & North Dallas',
    hours: [
      { days: 'Monday – Friday', time: '7:30 AM – 5:30 PM', note: 'Drop-offs & Written Estimates' },
      { days: 'Saturday', time: '8:30 AM – 1:00 PM', note: 'Estimates & Pickups by Appt' },
      { days: 'Sunday', time: 'Closed', note: '24/7 Secure Night Drop & Tow Access' },
    ],
    towingNote: 'Need a tow? Call us directly and we will coordinate flatbed pickup straight to our intake bay.',
    rentalPartnerNote: 'Direct Enterprise & Hertz pickup available right from our customer lounge.',
  },
  hero: {
    eyebrow: 'Independent Collision Center • All Insurance Accepted',
    headlineStart: 'Factory-Exact Collision Repair.',
    headlineAccent: 'Back on the Road Faster.',
    subcopy:
      'From fender benders and hail dents to major structural restoration, our certified technicians repair your vehicle to OEM safety standards—handling every insurance detail with zero guesswork.',
    primaryCta: 'Request Free Estimate',
    secondaryCta: 'How Claims Work',
    trustHighlights: [
      { label: 'Lifetime Warranty', sublabel: 'Paint, metalwork & workmanship' },
      { label: 'Same-Day Estimates', sublabel: 'In-bay or via damage photos' },
      { label: 'All Insurers Welcome', sublabel: 'Direct billing & supplement handling' },
    ],
    showcaseImage: '/images/hero-shop.jpg',
    bayStatusLabel: 'Intake Bay Open • Same-Day Digital & Drive-In Estimates',
  },
  services: [
    {
      id: 'collision',
      tabLabel: 'Collision Repair',
      title: 'Full-Service Collision & Accident Repair',
      subtitle: 'Unibody, aluminum, steel & bumper restoration built to OEM safety tolerances.',
      summary:
        'Whether it is a parking-lot impact or a multi-panel highway collision, we disassemble, inspect hidden structural and sensor damage, and restore panel gaps, crumple zones, and factory finish without cutting corners.',
      turnaround: '3–7 Business Days (avg. depending on parts)',
      warrantyNote: 'Backed by our Written Lifetime Workmanship Warranty',
      idealFor: 'Fender benders, front/rear-end impacts, side-swipes & multi-panel insurance claims',
      badgeMetric: '100% OEM Spec Procedures',
      coverage: [
        'Bumper cover, fender, quarter panel & hood replacement or repair',
        'Aluminum & high-strength steel (AHSS) structural panel welding',
        'Hidden damage blueprint teardown & insurance supplement approval',
        'Pre- and post-repair OEM diagnostic module scanning',
      ],
      processSteps: [
        { step: '01 Blueprint & Scan', detail: 'Full teardown inspection and pre-repair electronic system scan.' },
        { step: '02 Insurer Approval', detail: 'Line-by-line documentation sent straight to your adjuster.' },
        { step: '03 Metal & Refinish', detail: 'Precision body restoration, seam sealing, and booth curing.' },
        { step: '04 QC & Road Test', detail: 'Multi-point fitment inspection, post-scan, and detail wash.' },
      ],
    },
    {
      id: 'paint',
      tabLabel: 'Auto Paint & Match',
      title: 'Computerized Auto Paint & Color Matching',
      subtitle: 'Spectrophotometer color scanning and heated downdraft spray booths.',
      summary:
        'Modern tri-coat pearls and metallic finishes cannot be eyeballed. We read your vehicle’s exact pigment formula digitally, spray premium waterborne basecoat in a dust-controlled downdraft booth, and bake the clearcoat to factory hardness.',
      turnaround: '2–4 Business Days',
      warrantyNote: 'Lifetime Guarantee Against Peeling, Blistering & Color Delamination',
      idealFor: 'Deep key scratches, bumper scuffs, peeling clearcoat & multi-panel blending',
      badgeMetric: 'Digital Spectrophotometer Match',
      coverage: [
        'Digital 5-angle metallic & tri-coat pearl color matching',
        'Adjacent panel blending for invisible factory transitions',
        'Heated downdraft spray booth baking for zero dust nibs',
        'Multi-stage wet sanding, cut, and showroom gloss polishing',
      ],
      processSteps: [
        { step: '01 Surface Prep', detail: 'Feather-edging, corrosion-resistant primer, and precision masking.' },
        { step: '02 Color Scan', detail: 'Digital paint camera reads exact factory variant & fade.' },
        { step: '03 Booth Application', detail: 'Waterborne basecoat + high-solids UV clearcoat cured in-booth.' },
        { step: '04 Gloss Finish', detail: 'Color inspection under daylight lamps and final polish.' },
      ],
    },
    {
      id: 'dent-hail',
      tabLabel: 'Dent & Hail Repair',
      title: 'Paintless Dent Repair (PDR) & Storm Hail Care',
      subtitle: 'Preserve your original factory paint with fast, non-invasive dent removal.',
      summary:
        'For door dings, minor creases, and widespread hail damage where the factory paint remains unbroken, our master PDR technicians massage aluminum and steel panels back to glass-flat alignment—saving time and preserving resale value.',
      turnaround: 'Same Day – 3 Business Days',
      warrantyNote: 'Zero Bondo, Zero Repainting When Paint Is Intact',
      idealFor: 'Hailstorm roof & hood dents, parking-lot door dings & lease-return prep',
      badgeMetric: 'Keeps 100% Factory Paint',
      coverage: [
        'Comprehensive hailstorm insurance estimates & claim handling',
        'Precision LED line-board inspection for microscopic dimples',
        'Aluminum hood and steel roof/trunk panel restoration',
        'Hybrid PDR + conventional refinishing for severely stretched metal',
      ],
      processSteps: [
        { step: '01 LED Mapping', detail: 'High-contrast line-board lighting counts and maps every dent.' },
        { step: '02 Panel Access', detail: 'Careful trim removal for clean backside tool access.' },
        { step: '03 Precision Massaging', detail: 'Micro-taps restore metal memory without harming clearcoat.' },
        { step: '04 Light-Bar Verify', detail: 'Final reflection sweep confirms laser-straight body lines.' },
      ],
    },
    {
      id: 'frame-adas',
      tabLabel: 'Frame & ADAS',
      title: 'Structural Frame Straightening & ADAS Calibration',
      subtitle: 'Laser-measured chassis alignment and safety sensor recalibration.',
      summary:
        'Even a low-speed bumper hit can shift unibody rails or knock radar, blind-spot, and lane-keep cameras out of calibration. We use computerized millimeter-accurate frame benches and OEM calibration targets so your vehicle protects you like day one.',
      turnaround: '3–6 Business Days',
      warrantyNote: 'Printed Before/After Laser Measurement & Calibration Certificates',
      idealFor: 'Heavy impacts, misaligned doors/hoods, radar/camera warnings & suspension hits',
      badgeMetric: 'Millimeter Laser Bench',
      coverage: [
        '3D computerized chassis & unibody laser measuring printout',
        'Hydraulic structural rail pulling and sectioning to OEM spec',
        'Forward radar, blind-spot monitor & lane-departure camera calibration',
        '4-wheel suspension alignment and steering angle reset',
      ],
      processSteps: [
        { step: '01 3D Laser Measure', detail: 'Compare chassis reference points against factory blueprints.' },
        { step: '02 Structural Pull', detail: 'Controlled hydraulic pulls restore exact crash-zone geometry.' },
        { step: '03 Sensor Calibration', detail: 'Static target & dynamic road calibration of ADAS modules.' },
        { step: '04 Printout Proof', detail: 'You receive verified measurement & calibration documentation.' },
      ],
    },
    {
      id: 'mechanical-fleet',
      tabLabel: 'Fleet & Auto Care',
      title: 'Commercial Fleet, Bumper & Collision Mechanical',
      subtitle: 'Priority turnaround for work trucks, delivery vans & daily drivers.',
      summary:
        'Downtime costs commercial operators real money. We support local service vans, contractor pickups, and business fleets with dedicated bay priority, transparent flat-rate estimates, and collision-related mechanical repairs under one roof.',
      turnaround: '24–72 Hours (Priority Fleet Lane)',
      warrantyNote: 'Dedicated Account Billing & Priority Commercial Scheduling',
      idealFor: 'Sprinter vans, contractor pickups, dealership reconditioning & collision mechanical',
      badgeMetric: 'Priority Commercial Bay',
      coverage: [
        'Commercial van & pickup bumper, step, door & cargo panel repairs',
        'Radiator, condenser, cooling & A/C recharge after front-end hits',
        'Headlight restoration, mirror/glass replacement & trim swaps',
        'Consolidated monthly invoicing for local business fleets',
      ],
      processSteps: [
        { step: '01 Fast Intake', detail: 'Photo estimate or drive-up check gets parts ordered immediately.' },
        { step: '02 Pre-Order Parts', detail: 'Keep your vehicle earning until parts arrive at our shop.' },
        { step: '03 Rapid Turnaround', detail: 'Dedicated commercial tech bay minimizes out-of-service hours.' },
        { step: '04 Ready to Roll', detail: 'Safety inspection, lighting check, and fleet invoice summary.' },
      ],
    },
  ],
  insuranceCarriers: [
    'State Farm',
    'GEICO',
    'Progressive',
    'Allstate',
    'USAA',
    'Liberty Mutual',
    'Travelers',
    'Farmers',
  ],
  claimSteps: [
    {
      number: '01',
      title: 'Fast Free Estimate',
      duration: '15–20 Minutes',
      description:
        'Upload damage photos online or swing by our intake bay—no appointment needed. We write a transparent, line-item computerized estimate.',
    },
    {
      number: '02',
      title: 'Direct Insurer Coordination',
      duration: 'We Handle the Paperwork',
      description:
        'Share your claim number and we take over—submitting photos, negotiating hidden-damage supplements, and billing your carrier directly.',
    },
    {
      number: '03',
      title: 'OEM-Spec Repair & Updates',
      duration: 'Live Text Milestones',
      description:
        'Your vehicle moves through disassembly, bodywork, refinishing, and calibration while you get proactive photo/text updates at every milestone.',
    },
    {
      number: '04',
      title: 'Final QC & Lifetime Warranty',
      duration: 'Clean & Ready',
      description:
        'We complete a 40-point fitment and paint inspection, run a final diagnostic scan, detail the exterior/interior, and hand back your keys.',
    },
  ],
  customerRights: {
    title: 'Your Vehicle. Your Choice of Repair Shop.',
    summary:
      'By law in all 50 states, you have the right to choose where your car is repaired—even if an insurance representative recommends one of their direct-repair shops.',
    bullets: [
      'You are never required to collect multiple estimates before choosing your shop.',
      'We work for you—not the insurance company—advocating for proper OEM parts and safe repair procedures.',
      'We handle hidden damage supplements directly with your adjuster so you are never stuck in the middle.',
    ],
  },
  beforeAfterCases: [
    {
      id: 'collision-case',
      category: 'Bumper & Collision',
      title: 'Front Quarter, Bumper & Headlight Restoration',
      vehicle: '2023 GMC Terrain SLT — Gunmetal Metallic',
      turnaround: '4 Business Days',
      beforeImage: '/images/before-collision.jpg',
      afterImage: '/images/after-collision.jpg',
      beforeCaption: 'Intake: Crushed front-left bumper corner, creased fender & cracked headlamp housing',
      afterCaption: 'Delivered: Factory OEM panel gaps, sensor recalibration & matched metallic clearcoat',
      repairNotes:
        'Replaced bumper cover, absorber, and LED headlamp assembly; repaired steel fender arch, blended hood edge, and recalibrated front parking sensors.',
      scopeTags: ['OEM Front Bumper', 'Fender Metalwork', 'Sensor Calibration', 'Metallic Blend'],
      insurerNote: 'Covered via direct insurance billing (1 hidden-bracket supplement approved in 24 hrs)',
    },
    {
      id: 'paint-case',
      category: 'Paint Refinishing',
      title: 'Deep Side-Swipe Scratch & Tri-Coat Crimson Refinish',
      vehicle: '2022 Dodge Charger R/T — Octane Red Pearl',
      turnaround: '3 Business Days',
      beforeImage: '/images/before-paint.jpg',
      afterImage: '/images/after-paint.jpg',
      beforeCaption: 'Intake: Deep clearcoat & basecoat gouges across front fender and driver door',
      afterCaption: 'Delivered: Spectrophotometer-matched tri-coat pearl baked in downdraft booth',
      repairNotes:
        'Stripped damaged area to bare metal, applied epoxy primer, digitally matched tri-coat crimson pearl, and blended across fender and door for zero color shift.',
      scopeTags: ['Tri-Coat Pearl Match', 'PPG Waterborne', 'Downdraft Booth Cure', 'Multi-Stage Polish'],
      insurerNote: 'Customer-pay transparent quote — finished on schedule with lifetime paint warranty',
    },
    {
      id: 'hail-case',
      category: 'Dent & Hail',
      title: 'Spring Hailstorm Hood & Fender Paintless Restoration',
      vehicle: '2024 Ford F-150 Lariat — Antimatter Steel Blue',
      turnaround: '2 Business Days',
      beforeImage: '/images/before-hail.jpg',
      afterImage: '/images/after-hail.jpg',
      beforeCaption: 'Intake: 38+ hail dimples and sharp hood crease distorting body reflections',
      afterCaption: 'Delivered: 100% factory aluminum paint preserved with laser-straight reflections',
      repairNotes:
        'Performed precision aluminum Paintless Dent Repair under LED line-boards—eliminating every hail impact with zero body filler and preserving original factory paint.',
      scopeTags: ['Aluminum PDR', 'Zero Repainting', 'Hail Insurance Claim', '48-Hr Turnaround'],
      insurerNote: 'Comprehensive storm claim — approved at 100% with zero depreciation to factory paint',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Marcus & Hannah T.',
      location: 'Local Vehicle Owner',
      vehicle: '2023 Honda CR-V Hybrid',
      service: 'Rear Collision & ADAS Calibration',
      rating: 5,
      dateLabel: '2 weeks ago',
      quote:
        'Got rear-ended on the highway and dreaded dealing with insurance. They wrote the estimate in 15 minutes, coordinated our Enterprise rental, and fought for OEM parts when the adjuster pushed aftermarket. Paint match is completely invisible.',
      source: 'Google Verified Review',
    },
    {
      id: 'rev-2',
      author: 'David K.',
      location: 'Small Business Fleet Owner',
      vehicle: '2022 Ford Transit 250',
      service: 'Commercial Fleet Body Repair',
      rating: 5,
      dateLabel: '1 month ago',
      quote:
        'We run six HVAC service vans and cannot afford a van sitting in a shop for three weeks. They pre-ordered the side door and bumper before drop-off and had our truck back on the road in 48 hours flat.',
      source: 'Google Verified Review',
    },
    {
      id: 'rev-3',
      author: 'Stephanie R.',
      location: 'Local Vehicle Owner',
      vehicle: '2024 Mazda CX-50 (Soul Red)',
      service: 'Auto Paint & Blending',
      rating: 5,
      dateLabel: '1 month ago',
      quote:
        'Everyone warned me that metallic red is impossible to color match. Under direct sunlight you honestly cannot tell which door was repainted. Text updates every Tuesday and Thursday kept me totally stress-free.',
      source: 'Carfax Verified Customer',
    },
    {
      id: 'rev-4',
      author: 'Carlos M.',
      location: 'Local Vehicle Owner',
      vehicle: '2023 Chevrolet Silverado 1500',
      service: 'Hail Damage PDR',
      rating: 5,
      dateLabel: '2 months ago',
      quote:
        'After the April hailstorm my hood and roof looked like a golf ball. They saved my factory paint with paintless dent repair, handled the entire supplement with USAA, and detailed the truck inside and out before pickup.',
      source: 'Google Verified Review',
    },
  ],
  faqs: [
    {
      question: 'Do I need an appointment for a free repair estimate?',
      answer:
        'No appointment is required for drive-in estimates Monday through Friday during regular business hours—most written estimates take 15 to 20 minutes. You can also submit damage photos right on this page for a fast preliminary estimate.',
    },
    {
      question: 'My insurance company told me to use their preferred shop. Do I have to?',
      answer:
        'No. By law across the United States, you have the right to choose any licensed repair facility you trust. We work directly with all major insurance carriers, handle claim supplements, and bill them directly—while putting your safety and vehicle value first.',
    },
    {
      question: 'Can you help arrange towing or a rental car while my vehicle is repaired?',
      answer:
        'Yes. If your vehicle is unsafe to drive, call us and we will coordinate flatbed towing straight to our secured lot. For rentals, Enterprise and Hertz pick up directly from our office, and we align drop-off timing so you are never left stranded.',
    },
    {
      question: 'How long will my collision or paint repair take?',
      answer:
        'Minor bumper, scuff, and paintless dent repairs typically take 1 to 3 business days. Moderate collision repairs average 3 to 7 business days once parts arrive. We pre-order parts whenever possible and send proactive text updates twice a week.',
    },
    {
      question: 'Will the new paint match my original factory color?',
      answer:
        'Yes. We use a multi-angle digital spectrophotometer camera to scan your exact paint variant and aging, mix PPG waterborne OEM formulas in-house, and blend adjacent panels inside a climate-controlled downdraft spray booth.',
    },
    {
      question: 'What does your Lifetime Workmanship Warranty cover?',
      answer:
        'Our written warranty covers all metalwork, structural repairs, panel fitment, and paint finish (against peeling, blistering, cracking, or loss of gloss) for as long as you own the vehicle.',
    },
  ],
};
