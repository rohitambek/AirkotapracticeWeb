export const APP_URL = 'https://www.airkotapractice.com/'

export type Person = { name: string; role: string; qualification: string; photo?: string }

/**
 * Business details shown across the site. Anything left as null or empty is
 * hidden from visitors, so fill these in as they are confirmed.
 */
export const site = {
  email: 'support@airkotapractice.com',
  phone: null as string | null, // e.g. '+91 98765 43210'
  whatsapp: null as string | null, // digits only with country code, e.g. '919876543210'
  address: null as string | null,
  legalName: null as string | null, // registered business name, if different

  proPrice: '₹499' as string | null, // as shown in the app on 22 December 2026
  proValidity: null as string | null, // e.g. 'Valid for 12 months' or 'Valid until your 2027 exam'
  refundPolicy: null as string | null, // e.g. 'Full refund within 7 days of payment if ...'

  founderStory: [] as string[], // one string per paragraph
  team: [] as Person[], // real people only, with their agreement

  legalReviewed: false, // set to true once the legal pages have been checked
}
