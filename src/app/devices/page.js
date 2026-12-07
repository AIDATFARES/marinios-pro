import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Marinios IPTV | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'Marinios IPTV runs on Firestick, Samsung, LG, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac: the best IPTV subscription in 4K on 1 to 3 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Which devices can run Marinios IPTV?"
        lead="Marinios IPTV plays inside player apps, so nearly every recent TV, streaming stick, set-top box, phone, tablet and computer can run it. Find your device below, see which store the app comes from and open the matching [install guide](/installation/). One plan covers them all; your screen count decides how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Not on the list? Anything that runs a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read how <Link href="/support/getting-started/#what-you-receive">login types</Link> work.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to pick?"
        text="Tell the [Marinios IPTV team](/contact/) what is plugged into your TV and we will point you to the smoothest option. The [getting started help](/support/getting-started/) covers login types too."
        primary={{ href: '/installation/', label: 'Open the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
