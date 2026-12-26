import JsonLd from "@/components/site/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import CareersView from "@/components/site/CareersView";

const page = {
  title: "Careers",
  description:
    "Careers at Rebellion LLP: send an open application in product engineering, fintech and payments, blockchain and climate tech, or research and development.",
  path: "/careers",
};

export const metadata = pageMetadata(page);

export default function CareersPage() {
  return (
    <>
      <JsonLd graph={pageSchema({ ...page, name: page.title })} />
      <CareersView />
    </>
  );
}
