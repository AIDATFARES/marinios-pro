import { site, facts } from '@/config/site';

/**
 * Legal pages — drafts that reflect how this website actually works (no
 * customer accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. Have them reviewed, ideally by a lawyer;
 * while `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Marinios IPTV”, “we”, “us”)` : 'Marinios IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;


export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Marinios IPTV | Terms of Service: Orders and Screens',
    metaDescription: 'Marinios IPTV terms of service in plain English: how orders and activation work, screen limits, household use, refunds and support, before you subscribe.',
    description: 'The rules that apply when you browse this website or subscribe to a Marinios IPTV plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to everyone who visits ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['Marinios IPTV provides access to an internet television service. When your order is confirmed we send login details, which you type into a compatible player app made by a third party. We do not make, sell or control those apps.', 'Channels and VOD titles change over time. If one channel matters a lot to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. How to order and pay', p: ['Orders are placed by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and [order form](/order/), which only prepare that message. This website takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment methods available when you order in the chat.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens stream together. You may install the player on more devices, but only that many can play at once.', 'Your login is for your own household. Sharing it outside your home, selling it on or publishing it is not allowed, and lines used that way can be suspended. Reselling is allowed only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or pass on streams and not to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work hard to keep the service stable, but your experience also depends on things outside our control, such as your internet line, your device and third-party apps. We cannot guarantee uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, Marinios IPTV is not responsible for indirect or consequential losses arising from use of the service. Your statutory consumer rights remain unchanged.'] },
      { h: '10. Changes to the terms', p: ['These terms may be revised from time to time. The date at the top of the page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`Questions about these terms can be sent on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Marinios IPTV | Privacy Policy: What Data We Keep and Why',
    metaDescription: 'Marinios IPTV privacy policy: no user accounts, no tracking cookies, forms that only open WhatsApp, the subscription details we keep and your data rights.',
    description: 'What data this website and the Marinios IPTV team handle, why, and what you can choose.',
    sections: [
      { h: '1. Responsibility for your data', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts here and form entries are not stored. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a ready-made message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and requested pages, to deliver the site securely.'] },
      { h: '3. Cookies and storage', p: ['We set no advertising or analytics cookies. One small flag is saved in your browser so the WhatsApp tip stays closed after you dismiss it. If this ever changes we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages, and use them to answer you, process your order and give support. WhatsApp is operated by WhatsApp LLC and Meta, whose own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan, its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, and deleted afterwards.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to operate the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may be updated. The “last updated” date above shows which version is current.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Marinios IPTV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'Marinios IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, ask for a refund. Steps and conditions.',
    description: 'When a Marinios IPTV subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a brief description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is an internet connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds are returned through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not limit any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Marinios IPTV | DMCA and Copyright Policy',
    metaDescription: 'Marinios IPTV DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and repeat cases are handled.',
    description: 'How rights holders can raise a copyright concern with Marinios IPTV and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['Marinios IPTV respects the rights of content owners and expects customers to do the same. Every copyright notice is reviewed, and valid ones are acted on, which may mean removing or disabling access to the material concerned.'] },
      { h: '2. Submitting a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['The physical or electronic signature of the rights holder or a person authorised to act for them', 'The copyrighted work you believe has been infringed', 'The material or channel in question, described well enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['Subscriptions of users who repeatedly infringe copyright may be suspended or ended.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and are used only to describe [compatibility](/devices/). Their appearance does not imply endorsement.'] },
    ],
  },
};
