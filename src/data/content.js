/** Marketing content blocks. Every claim in this file must stay accurate for Marinios IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sports' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Weekend rounds, cup ties and international fixtures are listed in the guide ahead of kick-off, so you can plan the evening around them.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'Dedicated sports networks and game-by-game channels keep a single match easy to spot on a night with a dozen of them.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and combat sport', text: 'Grand prix weekends, boxing cards and MMA events get their own groups, so they sit together instead of being scattered.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Movies of every kind', text: 'Recent releases, old favourites and genre shelves across 200,000+ titles, each with a poster, a rating and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Full series, season by season', text: 'Shows are filed by season and episode. Start from the pilot, or jump straight into the episode where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K shelf', text: 'Ultra HD material has its own groups, with Full HD copies close by for slower connections and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'National and international news channels run all day, from the early bulletin to live coverage of a breaking story.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'Network channels and their local affiliates are grouped by city, each showing what is on now and what is next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and lifestyle', text: 'Travel, food, nature, reality and music channels for the evenings when nothing big is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ TV', text: 'Children’s channels sit in their own groups, and most player apps let you keep them apart from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and family-friendly films in the on-demand library, ready for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from your home country', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, so bilingual homes can watch in both languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 3, 6 or 12 months and 1, 2 or 3 screens on the [pricing page](/pricing/). Not sure yet? Ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice opens as a ready-made message. Once payment is agreed, your [login details](/support/getting-started/#what-you-receive) arrive in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Install and watch', text: 'Follow the [guide for your device](/installation/), type in your login and the channel list loads. If you get stuck, the team is online.', href: '/installation/', cta: 'See the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'mrn-netflix-4k-series': [1920, 952], 'mrn-anime-library': [1920, 951], 'mrn-disney-series': [1920, 951],
  'mrn-college-football-live': [1920, 951], 'mrn-nba-summer-league': [1920, 946], 'mrn-mlb-at-bat': [1920, 946],
  'mrn-general-news-hour': [1920, 947], 'mrn-world-news-live': [1920, 950], 'mrn-sports-studio-talk': [1920, 946],
  'mrn-f1-paddock': [1920, 946], 'mrn-ucl-replay-night': [1920, 952], 'mrn-ucl-replay-day': [1920, 950],
  'mrn-hbo-drama': [1920, 918], 'mrn-abc-morning-show': [1920, 980], 'mrn-cbs-saturday-feature': [1920, 971],
  'mrn-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('mrn-tsn-hockey'), title: 'Hockey night with the schedule below', text: 'A live NHL game in the player, a list of sports channels at the side and the evening’s fixtures along the bottom.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('mrn-netflix-4k-series'), title: 'Rows of 4K series posters', text: 'An Ultra HD series section where every tile shows the poster, the year and a rating.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('mrn-abc-morning-show'), title: 'Local stations listed by city', text: 'A network’s local channels, a morning show on air and the timeline guide showing what comes next.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('mrn-college-football-live'), title: 'College football on a Saturday', text: 'A game in progress on a sports network, with kick-off times for the other matchups in the same group.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('mrn-anime-library'), title: 'A big anime section', text: 'Long-running favourites next to recent seasons in a poster grid, each with a year and a rating.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('mrn-ucl-replay-night'), title: 'Evening football replays', text: 'A replay channel for European club football, with the clock and the score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('mrn-hbo-drama'), title: 'Premium drama channels', text: 'A premium entertainment group with a period drama playing and its sister channels listed next to it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('mrn-mlb-at-bat'), title: 'A channel for every ball game', text: 'A baseball package where each game has its own channel, named by the teams and the first pitch.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('mrn-disney-series'), title: 'Animated and family series', text: 'A family category sorted by the date added, with live-action and animated shows side by side.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('mrn-f1-paddock'), title: 'Race weekend from the paddock', text: 'A motorsport group with channels in several languages, here showing an interview before the race.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('mrn-general-news-hour'), title: 'The evening bulletin', text: 'A general entertainment group where each channel shows its current programme, with a news bulletin on screen.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('mrn-nba-summer-league'), title: 'Basketball, one channel per game', text: 'Separate channels for each game, with the player showing the closing minutes of a summer-league matchup.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('mrn-world-news-live'), title: 'Rolling international news', text: 'A news category of all-day channels, each with its current programme listed beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('mrn-ucl-replay-day'), title: 'Full-match replays by day', text: 'Another club-football replay channel, an afternoon match underway and the score at the top of the screen.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('mrn-cbs-saturday-feature'), title: 'Saturday features on regional TV', text: 'A regional station airing a weekend feature, with the next shows lined up in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('mrn-sports-studio-talk'), title: 'Studio analysis on a sports channel', text: 'A premium sports package listed channel by channel, with a studio discussion on air in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'main regions' },
];

export const features = [
  { icon: 'spark', title: 'A sharp 4K picture', text: 'Many channels and titles stream in 4K Ultra HD, the rest in Full HD. The result also depends on the source, your device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A working TV guide', text: 'The [EPG](/support/troubleshooting/#empty-guide) loads in supported apps, so tonight’s schedule is one scroll away.' },
  { icon: 'devices', title: 'No extra equipment', text: 'Use a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [getting started guide](/support/getting-started/#what-you-receive) explains which one suits your app.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sports, news, movies, kids and world TV are grouped by type and country, which keeps the [channel line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: 'One to three screens', text: 'Install the app on as many devices as you like. Your [plan](/pricing/) decides how many of them can play at the same time.' },
  { icon: 'chat', title: 'People, not bots', text: 'Message the [support team](/support/) at any hour and a real person looks at your actual setup.' },
  { icon: 'gift', title: 'Test before you pay', text: 'Ask for a [free trial](/free-trial/) and check the picture on your own TV and connection first.' },
];

export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'A [free trial](/free-trial/) lets you try Marinios IPTV on your own screen before paying.' },
  { icon: 'plans', title: 'Clear prices', text: 'Every [plan](/pricing/) shows its total, its length and its screens. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from every part of the world.' },
];
