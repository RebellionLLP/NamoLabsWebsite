import Cta from "@/components/site/Cta";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { Btn, Lines, Plate, Reveal } from "@/components/site/ui";
import { pageMetadata, pageSchema } from "@/lib/seo";

const page = {
  title: "Products",
  description:
    "Products built by Rebellion LLP: TierraTrace for supply-chain traceability and Digital Product Passports, and BluPay for offline payments.",
  path: "/products",
};

export const metadata = pageMetadata(page);

const products = [
  {
    id: "tierratrace",
    name: "TierraTrace",
    tag: "Climate and supply chain",
    plate: "contour" as const,
    lead: "Traceability for land, supply chains and climate data.",
    body: "TierraTrace is a supply-chain traceability and Digital Product Passport platform for manufacturers and exporters. It follows materials lot by lot, from supplier inputs through production to shipments, so a team can see which finished goods a quality issue affects.",
    cta: <Btn href="https://www.tierratrace.in" external>Visit TierraTrace</Btn>,
  },
  {
    id: "blupay",
    name: "BluPay",
    tag: "Payments",
    plate: "signal" as const,
    lead: "Offline payments: pay and get paid when the network drops out.",
    body: "BluPay is our offline payment service. It comes from the same principle as the rest of our work: design for patchy networks and low-end devices, so technology reaches people where they are.",
    cta: <Btn href="/contact">Ask about BluPay</Btn>,
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd graph={pageSchema({ ...page, name: page.title, type: "CollectionPage" })} />
      <PageHero
        id="products-page-title"
        label="Products"
        lines={["Products built", "for real-world", "conditions."]}
        plate="contour"
        seed={31}
        alt="Contour lines of a landscape"
        actions={
          <>
            <Btn href="#tierratrace">TierraTrace</Btn>
            <Btn tone="light" href="#blupay">
              BluPay
            </Btn>
          </>
        }
      >
        <p>
          Rebellion LLP builds two products of its own: TierraTrace, for traceability, and BluPay, for offline
          payments.
        </p>
      </PageHero>

      <div className="bg-paper text-char">
        {products.map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className="grid scroll-mt-4 gap-8 border-b border-char/15 px-5 py-16 md:px-8 lg:grid-cols-[37.5%_1fr] lg:gap-12 lg:py-24"
          >
            <Plate
              kind={p.plate}
              seed={70 + i}
              w={1000}
              h={700}
              sizes="(min-width: 1024px) 36vw, 92vw"
              className="grain aspect-[1.4] w-full self-start [clip-path:polygon(0_0,100%_0,100%_100%,14%_100%,0_88%)]"
            />
            <div className="flex flex-col justify-between gap-10">
              <div>
                <p className="label text-rb-deep">{p.tag}</p>
                <Lines
                  id={`${p.id}-title`}
                  lines={[p.name]}
                  className="display mt-4 text-[clamp(30px,3.6vw,60px)]"
                />
                <Reveal className="mt-6 max-w-xl space-y-4 text-[12.5px] leading-[1.8] text-char/85">
                  <p className="text-[14px] text-char">{p.lead}</p>
                  <p>{p.body}</p>
                </Reveal>
              </div>
              <div>{p.cta}</div>
            </div>
          </section>
        ))}
      </div>
      <Cta />
    </>
  );
}
