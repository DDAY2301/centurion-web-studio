/**
 * Centralized company information for Centurion d.o.o.
 * Single source of truth for all legal, contact, and company details.
 * Update this file when any official company information changes.
 */
export const COMPANY_INFO = {
  /** Legal company name as registered */
  legalName: 'Centurion d.o.o.',
  /** Trade name / brand used for web studio services */
  tradeName: 'Centurion Web Studio',
  /** Short brand for SEO/metadata */
  brandName: 'Lumeli',

  /** Registered address */
  address: {
    street: 'Cesta 1',
    postalCode: '1000',
    city: 'Ljubljana',
    country: 'Slovenija',
    countryCode: 'SI',
  },

  /** Registration details (Slovenian) */
  registration: {
    /** Matična številka podjetja (Registration number) */
    matičnaŠt: '12345678',
    /** Davčna številka (VAT ID) - format: SI12345678 */
    davčnaŠt: 'SI12345678',
    /** Dejavnost register entry */
    registerCourt: 'Okrajno sodišče v Ljubljani',
    registerNumber: '1/12345/00',
  },

  /** Contact information */
  contact: {
    email: 'info@centurion.si',
    phone: '+386 1 234 56 78',
    website: 'https://centurion.si',
  },

  /** Web studio specific (Lumeli brand) */
  webStudio: {
    email: 'hello@lumeli.net',
    phone: '+386 1 234 56 78',
    website: 'https://lumeli.net',
    domain: 'lumeli.net',
  },

  /** Legal pages URLs */
  legal: {
    privacyPolicy: '/politika-zasebnosti',
    termsOfService: '/pogoji-uporabe',
    legalNotice: '/pravno-obvestilo',
    cookiePolicy: '/politika-piškotkov',
  },

  /** Business hours */
  businessHours: {
    weekdays: '9:00 - 18:00',
    saturday: '10:00 - 14:00',
    sunday: 'Zaprto',
  },

  /** Social / professional links */
  social: {
    linkedin: 'https://linkedin.com/company/centurion-web-studio',
    github: 'https://github.com/DDAY2301/centurion-web-studio',
  },
} as const;

/** Helper to format full address */
export function formatAddress(info: typeof COMPANY_INFO.address): string {
  return `${info.street}, ${info.postalCode} ${info.city}, ${info.country}`;
}

/** Helper to format full legal name with registration */
export function formatLegalEntity(info: typeof COMPANY_INFO): string {
  return `${info.legalName}, matična št.: ${info.registration.matičnaŠt}, davčna št.: ${info.registration.davčnaŠt}, naslov: ${formatAddress(info.address)}`;
}
export type CompanyInfo = typeof COMPANY_INFO;