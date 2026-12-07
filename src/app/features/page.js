import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Marinios IPTV | IPTV Features: 4K, EPG, VOD and 3 Screens';
const description =
  'Marinios IPTV features: the best IPTV subscription with 50,000+ channels, 200,000+ VOD movies and series, 4K, EPG, Xtream and M3U logins and a free trial.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels laid out like a proper TV guide',
    text: 'Channels sit in groups by type and country, each with its logo and the programme on air. Hop between sports, news and entertainment with the remote and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/mrn-abc-morning-show.webp',
    alt: 'Marinios IPTV player showing local network stations by city, a morning programme and the guide timeline',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for the nights live TV is quiet',
    text: 'Movies and series have their own sections with posters and ratings. Episodes are filed by season, and most players resume at the minute you left off.',
    points: ['Movies and complete series', 'Posters, ratings and summaries', 'Resume playback in most apps'],
    image: '/images/player/mrn-netflix-4k-series.webp',
    alt: 'Marinios IPTV 4K series category with rows of posters, years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Install the player on every device at home. Your plan sets how many play together, so a match, a drama and a cartoon can run at the same moment.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A separate install guide for each device'],
    image: '/images/player/mrn-world-news-live.webp',
    alt: 'Marinios IPTV player with an international news channel and its programme list',
    w: 1920,
    h: 950,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with a Marinios IPTV subscription"
        lead="One Marinios IPTV subscription covers live TV, a VOD library, a TV guide and three login options. Here is what each part means in daily use, so you know exactly what you are buying before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Which features come with every plan?" id="all-features-title">
            All eight are part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="How can you log in to Marinios IPTV?" id="login-title">
            We send the login type that suits your device. The [getting started help](/support/getting-started/#what-you-receive) compares the three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that almost any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
