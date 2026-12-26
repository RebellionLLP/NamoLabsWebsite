import ContactForm from "@/components/site/ContactForm";
import JsonLd from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { Btn, Lines } from "@/components/site/ui";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, socials } from "@/lib/site-content";
import { pageMetadata, pageSchema } from "@/lib/seo";

const page = {
  title: "Contact",
  description:
    "Contact Rebellion LLP about technology services, TierraTrace, BluPay, research or careers. Email info@rebellionllp.com or call +91 63811 41795.",
  path: "/contact",
};

export const metadata = pageMetadata(page);

const link = "mt-2 inline-block underline-offset-4 hover:text-rb-deep hover:underline";

export default function ContactPage() {
  return (
    <>
      <JsonLd graph={pageSchema({ ...page, name: page.title, type: "ContactPage" })} />
      <PageHero
        id="contact-page-title"
        label="Contact"
        lines={["Talk to", "Rebellion."]}
        plate="grid"
        seed={37}
        alt="Abstract grid pattern"
        actions={
          <>
            <Btn href="#message">Write to us</Btn>
            <Btn tone="light" href="/careers#apply">
              Apply to join
            </Btn>
          </>
        }
      >
        <p>Tell us about a project, a product question or a research idea. Messages go straight to our team.</p>
      </PageHero>

      <section
        id="message"
        aria-labelledby="message-title"
        className="scroll-mt-4 bg-paper px-5 pb-32 pt-16 text-char md:px-8 lg:pb-40 lg:pt-24"
      >
        <div className="grid gap-12 lg:grid-cols-[37.5%_1fr]">
          <div>
            <Lines
              id="message-title"
              lines={["Let's build", "what's next."]}
              className="display text-[clamp(28px,3.2vw,52px)]"
            />
            <dl className="mt-10 space-y-6 text-[13px]">
              <div>
                <dt className="label text-char/70">Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-char/70">Phone</dt>
                <dd>
                  <a href={`tel:${CONTACT_PHONE_HREF}`} className={link}>
                    {CONTACT_PHONE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-char/70">Location</dt>
                <dd className="mt-2">Tamil Nadu, India</dd>
              </div>
              {socials.map((s) => (
                <div key={s.label}>
                  <dt className="label text-char/70">{s.label}</dt>
                  <dd>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                      Rebellion on {s.label}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <ContactForm className="max-w-2xl" />
        </div>
      </section>
    </>
  );
}
