export const faqCategories = [
  {
    id: 'basics',
    title: 'About Marinios IPTV',
    items: [
      { q: 'What is Marinios IPTV?', a: 'Marinios IPTV is an IPTV subscription: television that reaches you over your internet connection instead of through a dish, an aerial or a cable box. Live channels and a VOD library of movies and series play inside a player app on your TV, stick, phone or computer. You type in one login and the whole line-up loads. Each popular device has its own [install guide](/installation/).' },
      { q: 'Is it written Marinios IPTV, Marinios TV or MariniosIPTV?', a: 'All three point to the same service. We write it Marinios IPTV (sometimes shortened to Marinios), and you will also see people type MariniosIPTV or Marinios TV. Searching any of those spellings brings you to this site, [marinios.pro](/).' },
      { q: 'What is included in a subscription?', a: 'Every plan has 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD, plus an EPG TV guide. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Do I need a satellite dish, an aerial or a cable box?', a: 'No. Marinios IPTV runs only over broadband. You need a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Can I try Marinios IPTV before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and line first.' },
      { q: 'Which regions is the service made for?', a: 'Homes in the USA, Canada and Europe, with channels collected from all over the world. If you live elsewhere, [ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a subscription run?', a: 'Plans last 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) lists every price together with its cost per month.' },
      { q: 'What counts as a screen?', a: 'One device playing at one moment. You may install the app on as many devices as you like; the plan only limits how many of them stream together.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes, by 10%, for every plan length. That makes sharing between two TVs good value.' },
      { q: 'Can I add a screen or extend later?', a: 'Normally yes. [Write to us](/contact/) with your current plan and the team explains how to add a screen or renew.' },
      { q: 'Does the subscription renew by itself?', a: 'No. This website holds no card details, so nothing renews automatically. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices run Marinios IPTV?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app should I use?', a: 'It depends on your device. When you order, the team recommends a player that currently runs well on your model, and the [getting started help](/support/getting-started/#choosing-a-player) explains the options.' },
      { q: 'Does it work while I travel?', a: 'Yes. Your login works on any internet connection, at home or abroad, as long as you stay within your plan’s number of screens.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U playlist link or a MAG portal address on WhatsApp. The [getting started help](/support/getting-started/#what-you-receive) compares them.' },
      { q: 'Is setup difficult?', a: 'No. Install a player, enter your details and wait for the first load. Each [guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and next. If it looks empty, the [EPG fix](/support/troubleshooting/#empty-guide) tells you what to do.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. Nothing is ever charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) has the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check.' },
      { q: 'One channel will not load. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) lists more fixes.' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. Trying Marinios IPTV is free and you share no card details. The team sends your test access on WhatsApp.' },
  { q: 'What should I test?', a: 'Live channels, the TV guide and picture quality on your own device and connection. List the channels that matter most in the form, and read the [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like it, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I trial on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is one credit worth?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits; a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. Charge whatever suits your market. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get into the panel?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy credits?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are their first contact. Marinios IPTV supports you, the reseller, on WhatsApp 24/7, and your clients can use the free public [install guides](/installation/).' },
];
