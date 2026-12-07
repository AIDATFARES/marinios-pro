/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Marinios IPTV | Getting Started: Order, Login, Setup',
    metaDescription: 'Marinios IPTV getting started: choose a plan, get your Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K. WhatsApp help 24/7.',
    intro: 'Everything for day one, from choosing a plan to playing the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick the screens and the plan length on the [pricing page](/pricing/), or use the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'A team member replies in the chat, confirms the price and the payment method, then switches your line on. The website itself never takes a payment.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you will receive',
        body: [
          'You get one of three login types: **Xtream Codes** (a server address, a username and a password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes is the best fit for most modern players because it loads the channel groups, the TV guide and the VOD library together. An M3U link is one plain web address that nearly any player, VLC included, can open, though some apps load the guide separately. A MAG portal only applies to MAG set-top boxes and is tied to the MAC address printed on the box.',
          'Not sure which one your app wants? Tell us the app and the device and we will send the right one.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Marinios IPTV plays inside third-party player apps. The best one depends on your device, so the team names a player that currently runs well on your model.',
          'After installing it, open the [guide for your device](/installation/). You can put the player on several devices; your plan decides how many can stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as sent. Logins are case-sensitive and a trailing space causes an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'When it finishes, add the channels you watch daily to your favourites so they come first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'The team replies with trial access. You pay nothing, and you choose a plan only if you are happy. The [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Marinios IPTV | Troubleshooting: Buffering, Login, EPG',
    metaDescription: 'Marinios IPTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a dead channel and crashing apps, with 24/7 WhatsApp help.',
    intro: 'Quick fixes for the problems we see most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Make sure you are inside your plan’s screen limit: a phone or second TV left playing counts too. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Retype the details by hand. Look for capital letters, zero versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it to the [team](/contact/). We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players only load the guide when you use an Xtream Codes login. If you are on an M3U link, ask us whether switching login type would help. The EPG is the programme grid that shows what is on now and next for each channel; it needs the player to support it and the channel to carry guide data.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not play',
        body: [
          'Open two or three other channels. If they work, the trouble is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, a full stick is the usual reason.',
          'If it still crashes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Marinios IPTV | Billing Help: Renewals and Refunds',
    metaDescription: 'Marinios IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans start at $35 for 1 to 3 screens and never renew automatically.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew by themselves because this site keeps no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you from watching and support cannot resolve it within 5 days of purchase, you can ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or share it outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
