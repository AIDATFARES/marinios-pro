import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Marinios IPTV | About Our IPTV Service and Support';
const description =
  'Marinios IPTV is a best-value IPTV subscription for the USA, Canada and Europe with 50,000+ channels, 200,000+ VOD titles, a free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you decide with the full picture.' },
  { icon: 'devices', title: 'Your own devices', text: 'Marinios IPTV works on the [screens already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Human answers', text: 'Your message reaches a team member who looks at your real setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Who we are"
        title="About Marinios IPTV and how the service works"
        lead="Marinios IPTV (also written Marinios, MariniosIPTV or Marinios TV) is a [4K IPTV service](/features/) for people who want live TV, sports and movies on their own schedule, with no cable contract, no satellite dish and no technical background."
      />

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>What does Marinios IPTV do?</h2>
            <p>
              Marinios IPTV delivers live channels and an on-demand library over your home internet, in up to 4K. You add a player to a <Link href="/devices/">device you already have</Link>, enter the login we send and the whole line-up appears, grouped by type and country.
            </p>
            <h2>Why was it built this way?</h2>
            <p>
              In most homes several screens run at once: the match in the lounge, a drama on a tablet, the news on a phone. Marinios IPTV is organised around that, with <Link href="/pricing/">plans that are simple to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and help that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Marinios IPTV facts and figures">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four rules we work by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Which regions does Marinios IPTV serve?</h2>
          <p>
            The service is aimed at viewers in the USA, Canada and Europe, with national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Check the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Can you resell Marinios IPTV?</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced by us and retail prices set by you.
          </p>
          <h2>How are copyright holders treated?</h2>
          <p>
            There is a published <Link href="/dmca/">copyright policy</Link>, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Choose a plan <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Questions for the Marinios IPTV team?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
