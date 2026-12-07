import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Marinios IPTV | Order IPTV Online: Plan and Screens';
const description =
  'Marinios IPTV order form: choose 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. The best IPTV subscription, with 4K and 24/7 help.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order form"
        title="Order your Marinios IPTV subscription"
        lead="Choose the plan, the screens and your device, and the form writes a ready-to-send WhatsApp message for you. A team member then confirms the total, the payment method and the activation in the chat. Want to compare first? See [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
