import Cta from "@/components/site/Cta";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { Btn, Lines, Reveal, ServicePhoto } from "@/components/site/ui";
import { services } from "@/lib/site-content";
import { pageMetadata, pageSchema, servicesSchema } from "@/lib/seo";

const page = {
  title: "Services",
  description:
    "Technology services from Rebellion: product engineering, fintech and payments, blockchain and climate tech, and research and development.",
  path: "/services",
};

export const metadata = pageMetadata(page);

// Extra detail for each practice, and where it connects to the rest of the site.
const more: Record<(typeof services)[number]["id"], { detail: string; href: string; label: string }> = {
  product: {
    detail: "We take systems from early architecture through to production, then stay for support and iteration.",
    href: "/products",
    label: "See our own products",
  },
  payments: {
    detail: "This covers lending, wallet and banking integrations, and the offline payment work behind BluPay.",
    href: "/products#blupay",
    label: "See BluPay",
  },
  blockchain: {
    detail: "This covers smart contracts, verifiable ledgers and supply-chain platforms like TierraTrace.",
    href: "/products#tierratrace",
    label: "See TierraTrace",
  },
  research: {
    detail: "We prototype early, so the risks in an idea show up before a full build begins.",
    href: "/research",
    label: "Research at Rebellion",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd graph={[...pageSchema({ ...page, name: page.title }), ...servicesSchema]} />
      <PageHero
        id="services-page-title"
        label="Services"
        lines={["Technology services", "from first idea", "to production."]}
        plate="towers"
        seed={23}
        alt="Tower blocks seen from street level"
        actions={
          <>
            <Btn href="/contact">Discuss a project</Btn>
            <Btn tone="light" href="/products">
              Our products
            </Btn>
          </>
        }
      >
        <p>
          Rebellion LLP works with businesses, institutions and communities across four practices. The team that
          delivers this work also builds our own products, TierraTrace and BluPay.
        </p>
      </PageHero>

      <section aria-labelledby="practices-title" className="bg-paper px-5 py-16 text-char md:px-8 lg:py-24">
        <Lines
          id="practices-title"
          lines={["Four practices,", "one team."]}
          className="display text-[clamp(28px,3.2vw,52px)]"
        />
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.id} id={s.id} className="scroll-mt-20">
              <Reveal delay={(i % 2) * 0.06} className="cut-br flex h-full flex-col bg-concrete/65 [--c:36px]">
                <div className="relative aspect-[1.9] overflow-hidden">
                  <ServicePhoto src={s.image} focus={s.focus} sizes="(min-width: 768px) 48vw, 400px" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-8 p-6 md:p-8">
                  <div>
                    <h3 className="display text-[22px]">{s.title}</h3>
                    <p className="mt-3 max-w-md text-[12px] leading-[1.7] text-char/80">{s.body}</p>
                    <p className="mt-3 max-w-md text-[12px] leading-[1.7] text-char/80">{more[s.id].detail}</p>
                  </div>
                  <Btn tone="dark" href={more[s.id].href} className="self-start">
                    {more[s.id].label}
                  </Btn>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
