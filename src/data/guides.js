import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps stay app-neutral: the Marinios IPTV team tells each customer which login type
 * applies (Xtream Codes, M3U playlist or MAG portal) and which player currently runs best
 * on their hardware.
 */

const loginStep = {
  title: 'Enter your Marinios IPTV login',
  body: 'Pick the [login type](/support/getting-started/#what-you-receive) that matches what we sent: Xtream Codes (server address, username, password) or an M3U link. Type every value slowly, because logins are case-sensitive and one extra space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first load finish, then add favourites',
  body: 'The first sign-in downloads the channel list and the EPG guide, which can take a minute or two. When it is done, open a group, start a channel and mark the ones you watch most as favourites so they appear first.',
};

const sharedRequirements = [
  'An active Marinios IPTV plan or free trial, with the login we sent on WhatsApp',
  'A stable internet connection (on a TV, a network cable is steadier than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app refuses my login',
    a: 'Type the details by hand instead of pasting. Watch for capital letters, zero versus the letter O, and make sure the server address starts with “http://” and ends with its port. Still rejected? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or buffer',
    a: 'Restart the device and the router, use a cable if you can and pause big downloads on the same network. Also check that you are inside the screen limit of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) covers every step.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can arrive a few minutes after the first login. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or read the [EPG fix](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV with an HDMI port into a Marinios IPTV screen. You fetch one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) once and the channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and choose Search. You can also hold the microphone button on the remote and say the name of the player we recommended.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button changes to Open. Unsure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings, Applications, Manage Installed Applications, select the player and choose Clear cache, then Force stop. Restart the stick from Settings, My Fire TV. A nearly full stick is the usual cause, so remove apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all install players straight from Google Play. Once you are signed in, Marinios IPTV feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, launch the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested (the [getting started help](/support/getting-started/#choosing-a-player) explains the choice), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Open Settings, Apps, pick the player and clear its cache and storage. Restart from Settings, System, Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and ship with a store full of IPTV players. Some let you type your Marinios IPTV login on the TV; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the search icon to find the player our team named.' },
      { title: 'Install and launch', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Marinios IPTV M3U link or Xtream details there. Other apps let you sign in on the TV itself. You can also send the code to the [team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'App lists differ by country and TV model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS with the LG Content Store. Install a player from there and Marinios IPTV plays right on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, labelled just Apps on some models.' },
      { title: 'Get the player', body: 'Search for the player we recommended, choose Install and launch it from the home bar once it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your Marinios IPTV playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sports look jerky', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Marinios IPTV plays in an App Store player controlled with the Siri Remote, one of the tidiest living-room setups around. Guides for every other device are in the [install guide hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running an up-to-date tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, choose Get and open it when the download finishes.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings, System, Restart. If that does not help, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load Marinios IPTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#what-you-receive) to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address printed under the box (usually starting 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Send the MAC address from the sticker to the Marinios IPTV team [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “Marinios”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Choose Restart portal or unplug the box for ten seconds. The Marinios IPTV channel list loads as it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [getting started help](/support/getting-started/#what-you-receive) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Marinios IPTV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, so see the [buffering guide](/blog/fix-iptv-buffering/) for ways to keep usage down.' },
    ],
  },
  android: {
    intro: 'Google Play has plenty of IPTV players for Android phones and tablets, so Marinios IPTV can follow you anywhere with a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On Windows, use a dedicated IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly identical.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Marinios IPTV in a native Mac App Store player or open the playlist in VLC, just like on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Marinios IPTV login. In VLC choose File, Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Player apps change often, so the [Marinios IPTV team](/contact/) suggests one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
