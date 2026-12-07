/**
 * Marinios IPTV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Marinios IPTV.
 */

export const site = {
  name: 'Marinios IPTV',
  shortName: 'Marinios IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Marinios', 'Marinios TV', 'MariniosIPTV', 'Marinios IPTV subscription', 'marinios.pro'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.marinios.pro',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV that is easy to buy, easy to install and easy to live with.',
  description:
    'Marinios IPTV is a best-value IPTV subscription for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD movies and series, 4K, EPG, a free trial and 24/7 support.',
  ogImage: '/og/marinios-share.png',
  themeColor: '#ffffff',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Marinios IPTV, I would like some details about your IPTV plans.',
  header: 'Hello Marinios IPTV, I have a question before ordering.',
  support: 'Hello Marinios IPTV, I need help getting set up.',
  help: (topic) => `Hello Marinios IPTV, I checked "${topic}" in your help centre and still need assistance.`,
  installation: (device) => `Hello Marinios IPTV, please help me set up the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hi Marinios IPTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Marinios IPTV, I want the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What are the next steps?`,
  channels: 'Hello Marinios IPTV, could you check whether some channels I follow are in your line-up?',
  category: (name) => `Hello Marinios IPTV, I would like more information about your ${name} section.`,
  freeTrial: 'Hello Marinios IPTV, I would like to try the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Marinios IPTV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello Marinios IPTV, I would like information about becoming a reseller.',
  resellerDemo: 'Hello Marinios IPTV, can I get a walkthrough of the reseller panel before I buy credits?',
  footer: 'Hello Marinios IPTV, I have a question for your team.',
};
