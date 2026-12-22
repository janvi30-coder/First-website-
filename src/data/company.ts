/**
 * Verified company facts for USBG Composite Solutions.
 * Do not add unverified claims, client names, awards, or project counts here.
 */

export const IMAGES = {
  heroPiping: '/src/assets/images/hero_industrial_piping_1797756989019.jpg',
  compositePiping: '/src/assets/images/service_composite_piping_1797756993423.jpg',
  corrosionLining: '/src/assets/images/service_corrosion_lining_1797756993227.jpg',
  frpTanks: '/src/assets/images/service_frp_tanks_1797756990266.jpg',
  frpGrating: '/src/assets/images/service_frp_grating_1797756993911.jpg',
  teamSafety: '/src/assets/images/industrial_team_safety_1797756996166.jpg',
} as const;

export const SITE_URL =
  import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || 'https://www.usbgcomposite.com';

export const COMPANY = {
  name: 'USBG Composite Solutions',
  shortName: 'USBG',
  tagline: 'Delivering Excellence in Every Project',
  heroMessage: 'Engineered for Performance. Stronger. Lighter. Built to Last.',
  valuesStrip: ['Commitment', 'Quality', 'Safety', 'Success'],
  natureOfBusiness: 'Composite Engineering Solutions & Corrosion Protection Services',
  established: 2026,
  teamStrength: '20–30 professionals',
  founder: '[To be confirmed]',
  founderTitle: 'Founder & Director',
  headOffice: {
    line1: '502, A-Wing, 5th Floor, Sairaj Height Building',
    line2: 'Temghar Pipeline, Kalyan Road',
    city: 'Bhiwandi, Mumbai',
    postalCode: '421302',
    state: 'Maharashtra',
    country: 'India',
    full: '502, A-Wing, 5th Floor, Sairaj Height Building, Temghar Pipeline, Kalyan Road, Bhiwandi, Mumbai – 421302 (Maharashtra)',
    // Approximate coordinates for Bhiwandi, Temghar Pipeline area — confirm exact pin before launch
    geo: {
      latitude: 19.2967,
      longitude: 73.0631,
    },
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Temghar+Pipeline+Kalyan+Road+Bhiwandi+421302+Maharashtra+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  phonePrimary: '+91 87921 03292',
  phonePrimaryHref: 'tel:+918792103292',
  whatsappNumber: '918792103292',
  email: 'usbg.composite@zohomail.in',
  emailHref: 'mailto:usbg.composite@zohomail.in',
  website: 'www.usbgcomposite.com',
  gstin: '27AONPG7446P1Z4',
  pan: 'EKTPK9075G',
  officeCities: [
    'Udaipur',
    'Chittorgarh',
    'Jaipur',
    'Vadodara',
    'Jamnagar',
    'Surat',
    'Bharuch',
    'Pune',
    'Mumbai',
    'Angul',
    'Visakhapatnam',
    'Chennai',
    'Indore',
    'Bhopal',
  ],
  coverage: 'PAN India project execution; fast mobilization for shutdown projects',
  vision:
    'To be a trusted leader in composite engineering solutions, recognized for delivering innovative, sustainable, and reliable solutions that create long-term value for our clients and communities.',
  mission: [
    'Deliver premium quality composite solutions',
    'Ensure safety in every project we execute',
    'Build long-term relationships through trust and integrity',
    'Continuously innovate and adopt advanced technologies',
    'Contribute to a cleaner, safer, and sustainable environment',
  ],
  values: [
    {
      title: 'Commitment to Quality',
      description:
        'Consistent material selection, disciplined surface preparation, and documented inspection checkpoints across every installation.',
    },
    {
      title: 'Safety First',
      description:
        'Structured toolbox talks, job-specific PPE, permit-to-work compliance, and confined-space vigilance on live and shutdown sites.',
    },
    {
      title: 'Integrity & Transparency',
      description:
        'Clear project scopes, honest technical communication, and straightforward commercial reporting from quotation to handover.',
    },
    {
      title: 'Innovation',
      description:
        'Adopting practical composite engineering methods and modern jointing equipment to solve persistent corrosion challenges.',
    },
    {
      title: 'Teamwork',
      description:
        'Coordinated crews of skilled applicators, fusion technicians, and site supervisors working smoothly alongside plant teams.',
    },
    {
      title: 'Customer Focus',
      description:
        'Responsive scheduling, flexible crew mobilization, and practical execution designed around operational continuity.',
    },
    {
      title: 'Sustainability',
      description:
        'Composite systems designed to resist corrosion and built for long service life help reduce frequent asset replacement and industrial waste.',
    },
  ],
  whyChooseUs: [
    'Single-source solution for composite piping and corrosion protection',
    'Ability to execute projects in live plants and shutdown conditions',
    'Focus on safety, quality, and client satisfaction',
    'Transparent communication and professional project management',
    'Flexible workforce deployment based on project requirements',
  ],
  socialLinks: {
    // [ADD: Replace with official verified social URLs before launch]
    linkedin: '',
    youtube: '',
    facebook: '',
  },
} as const;

export function buildWhatsAppUrl(serviceName?: string): string {
  const message = serviceName
    ? `Hello USBG Composite Solutions, I would like to enquire about ${serviceName}.`
    : 'Hello USBG Composite Solutions, I would like to enquire about your composite engineering and corrosion protection services.';
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Brochure standards & certifications — ALL SUBJECT TO VERIFICATION.
 * The company must confirm, update, or remove each item prior to public launch.
 */
export interface VerificationStandard {
  code: string;
  title: string;
  scope: string;
  status: string;
}

export const STANDARDS_FOR_VERIFICATION: VerificationStandard[] = [
  {
    code: 'ISO 9001:2015',
    title: 'Quality Management System',
    scope: 'Referenced in brochure; active certificate number and scope are subject to verification before launch.',
    status: '[To be confirmed]',
  },
  {
    code: 'ASTM D2996',
    title: 'Filament-Wound Fiberglass (Glass-Fiber-Reinforced Thermosetting-Resin) Pipe',
    scope: 'Common industry reference for FRP/GRP piping systems; applicability per project specification is subject to verification.',
    status: '[To be confirmed]',
  },
  {
    code: 'ASTM D3517',
    title: 'Fiberglass (Glass-Fiber-Reinforced Thermosetting-Resin) Pressure Pipe',
    scope: 'Referenced for pressure pipe contexts; confirmation of applicable project use is subject to verification.',
    status: '[To be confirmed]',
  },
  {
    code: 'ASTM D3262',
    title: 'Fiberglass (Glass-Fiber-Reinforced Thermosetting-Resin) Sewer Pipe',
    scope: 'Referenced for gravity/effluent pipe contexts; project-level conformity is subject to verification.',
    status: '[To be confirmed]',
  },
  {
    code: 'AWWA C950',
    title: 'Fiberglass Pressure Pipe',
    scope: 'Referenced for water and industrial transmission lines; confirmation of scope is subject to verification.',
    status: '[To be confirmed]',
  },
  {
    code: 'International Standards',
    title: 'Project-Specific Engineering Codes',
    scope: 'General brochure phrasing referring to recognized piping and lining practices; exact codes must be confirmed per tender.',
    status: '[To be confirmed]',
  },
];
