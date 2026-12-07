import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Marinios IPTV | IPTV Subscription for Live Sports, 4K';
const description =
  'Marinios IPTV delivers the best IPTV subscription for sports, news and kids: 50,000+ channels, 200,000+ VOD movies and series in 4K, free trial, from $35.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: no image, same background as the page, centred */}
      <section className="mr-hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="mr-hero__inner hero-enter">
            <p className="mr-hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Official Marinios IPTV website'}{lowestMonthly ? ` · from ${lowestMonthly} a month` : ''}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Marinios IPTV</span>: the best IPTV subscription for live TV, sports and movies
            </h1>
            <p className="lead">
              Marinios IPTV is a #1 pick for people who want <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series without a cable contract. It streams in up to 4K to the <Link href="/devices/">Smart TV, stick or phone you already own</Link>, and every device has its own <Link href="/installation/">install guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Ask for a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mr-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Plans: three cards, straight after the hero */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="How much does a Marinios IPTV subscription cost?" id="plans-title" center>
            Three lengths, one to three screens. Every plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [round-the-clock help](/support/). The longer you commit, the less you pay per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className="specs" aria-label="Marinios IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="How do you start watching Marinios IPTV?" id="how-title">
            No engineer, no dish on the wall and no box to rent. A [supported device](/devices/) and a normal home internet line are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Movies and series posters */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="200,000+ VOD" title="Movies and series for when live TV can wait" id="vod-title">
            The on-demand library holds new releases, classics and whole series, filed by genre and season. A small taste of the shelf is rolling past below.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="What does the Marinios IPTV player look like?" id="gallery-title">
            Untouched screenshots from a player app: live sport next to its schedule, network and local stations, premium drama and full series. Everything comes with one [Marinios IPTV plan](/pricing/), and the [channels page](/channels/) explains the layout.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want these channels on your own screen?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask whether a channel you follow is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Which channels and shows are included?" id="cats-title">
            Sports, movies, news, kids and international TV each have a group of their own, so tonight’s match or the next episode is a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro build-intro--single">
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">How many screens does your home need?</h2>
              <p className="lead">
                With two or three screens the match can run in the lounge, a series in the bedroom and cartoons on a tablet, all on one Marinios IPTV login. Set it up below and send it to us in one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>A two-screen plan costs 10% less than two one-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on as many devices as you want; the screen count is how many play together</span></li>
                <li><Icon name="check" /> <span>Still unsure? Our <Link href="/blog/choose-iptv-plan/">plan guide</Link> does the maths for you</span></li>
              </ul>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Which devices work with Marinios IPTV?" id="devices-title">
            It runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Sell IPTV under your own name with Marinios</h2>
              <p className="lead">
                Buy credits in bulk, open client lines from your own panel and set your own prices. One credit covers one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Marinios team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Is it Marinios IPTV or Marinios TV, and what else do people ask?" id="faq-title">
              Short answers to the most common questions. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="IPTV guides worth reading before you buy" id="blog-title">
            Two long, practical articles from the Marinios IPTV team. More on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for tonight’s match or the next episode?"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View Marinios IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
