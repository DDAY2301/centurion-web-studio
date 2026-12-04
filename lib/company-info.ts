/**
 * Centralized company information for Centurion d.o.o.
 * Verified official registry data - NO fabricated information
 */
export const COMPANY_INFO = {
  /** Legal company name as registered in commercial register */
  legalName: 'CENTURION, trgovina in storitve, d.o.o.',
  /** Digital studio brand name */
  brandName: 'Lumeli',
  /** Trade name / brand used for web studio services */
  tradeName: 'Lumeli',

  /** Registered address from commercial register */
  address: {
    street: 'Ob dolenjski železnici 12',
    postalCode: '1000',
    city: 'Ljubljana',
    country: 'Slovenija',
    countryCode: 'SI',
  },

  /** Registration details from commercial register */
  registration: {
    /** Registration number in commercial register */
    registrationNumber: '9184015000',
    /** VAT ID (DDV) - format: SI95969977 */
    vatId: 'SI95969977',
    /** Date of registration */
    registrationDate: '1999-01-01',
  },

  /** Contact information from verified registry */
  contact: {
    email: 'dan.grmusa@gmail.com',
    website: 'https://lumeli.net',
  },

  /** Legal pages URLs */
  legal: {
    privacyPolicy: '/politika-zasebnosti',
    termsOfService: '/pogoji-uporabe',
    legalNotice: '/pravno-obvestilo',
    cookiePolicy: '/politika-piškotkov',
  },
};

/** Helper to format full address */
export function formatAddress(info: typeof COMPANY_INFO.address): string {
  return `${info.street}, ${info.postalCode} ${info.city}, ${info.country}`;
}

/** Helper to format full legal name with registration */
export function formatLegalEntity(info: typeof COMPANY_INFO): string {
  return `${info.legalName}, reg. št.: ${info.registration.registrationNumber}, DDV: ${info.registration.vatId}`;
}
export type CompanyInfo = typeof COMPANY_INFO;