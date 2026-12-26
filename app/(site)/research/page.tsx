import Link from "next/link";
import Cta from "@/components/site/Cta";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { Btn, Lines, Reveal } from "@/components/site/ui";
import { pageMetadata, pageSchema } from "@/lib/seo";

const page = {
  title: "Research",
  description:
    "Applied research at Rebellion LLP: technical discovery, prototypes and proof-of-concept work ahead of a build, and the questions behind TierraTrace and BluPay.",
  path: "/research",
};

export const metadata = pageMetadata(page);

const work = [
  {
    title: "Applied research",
    body: "We study a problem before proposing a system for it, so the build starts from what is known.",
  },
  {
    title: "Technical discovery",
    body: "We test the risky assumptions first: the data, the network, the devices and the security model.",
  },
  {
    title: "Proof of concept",
    body: "We build a working prototype that shows whether an idea holds up before a full build begins.",
  },
];

const link = "font-medium text-char underline decoration-rb underline-offset-4 hover:text-rb-deep";

export default function ResearchPage() {
  return (
    <>
      <JsonLd graph={pageSchema({ ...page, name: page.title })} />
      <PageHero
        id="research-page-title"
        label="Research"
        lines={["Research that", "ends in working", "technology."]}
        plate="lab"
        seed={27}
        alt="Abstract laboratory structure"
        actions={
          <>
            <Btn href="/contact">Propose a project</Btn>
            <Btn tone="light" href="/careers">
              Join the team
            </Btn>
          </>
        }
      >
        <p>
          Research is one of the four practices at Rebellion LLP. We do applied work: technical discovery and
          prototypes that lead to a product or a client system.
        </p>
      </PageHero>

      <section aria-labelledby="research-how-title" className="bg-paper px-5 py-16 text-char md:px-8 lg:py-24">
        <Lines
          id="research-how-title"
          lines={["From new idea to", "working prototype."]}
          className="display text-[clamp(28px,3.2vw,52px)]"
        />
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {work.map((w, i) => (
            <li key={w.title}>
              <Reveal delay={i * 0.06} className="cut-br h-full bg-concrete/65 p-6 [--c:28px] md:p-8">
                <h3 className="display text-[20px]">{w.title}</h3>
                <p className="mt-3 text-[12px] leading-[1.7] text-char/80">{w.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="research-questions-title"
        className="border-t border-char/15 bg-paper px-5 py-16 text-char md:px-8 lg:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-[37.5%_1fr] lg:gap-12">
          <Lines
            id="research-questions-title"
            lines={["Questions behind", "our products."]}
            className="display text-[clamp(28px,3.2vw,52px)]"
          />
          <div className="max-w-2xl space-y-8 text-[12.5px] leading-[1.8] text-char/85">
            <div>
              <h3 className="display text-[20px] text-char">How do you pay without a network?</h3>
              <p className="mt-3">
                Payments usually assume a live connection.{" "}
                <Link href="/products#blupay" className={link}>
                  BluPay
                </Link>{" "}
                starts from the opposite case: paying and getting paid when the network drops out.
              </p>
            </div>
            <div>
              <h3 className="display text-[20px] text-char">How do you prove where something came from?</h3>
              <p className="mt-3">
                <Link href="/products#tierratrace" className={link}>
                  TierraTrace
                </Link>{" "}
                applies ledgers and provenance to land, supply chains and climate data, so a claim about a product
                can be traced back to its records.
              </p>
            </div>
            <p>
              Research also supports our{" "}
              <Link href="/services" className={link}>
                client services
              </Link>
              , where it comes ahead of a build.
            </p>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
