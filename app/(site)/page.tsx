import Hero from "@/components/site/Hero";
import Stats from "@/components/site/Stats";
import Services from "@/components/site/Services";
import Principles from "@/components/site/Principles";
import Work from "@/components/site/Work";
import Cta from "@/components/site/Cta";
import JsonLd from "@/components/site/JsonLd";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata, pageSchema } from "@/lib/seo";

const page = { title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" };

export const metadata = pageMetadata(page);

export default function Home() {
  return (
    <>
      <JsonLd graph={pageSchema({ ...page, name: page.title })} />
      <Hero />
      <Stats />
      <Services />
      <Principles />
      <Work />
      <Cta />
    </>
  );
}
