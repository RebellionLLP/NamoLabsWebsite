import JsonLd from "@/components/site/JsonLd";
import { pageMetadata, pageSchema } from "@/lib/seo";
import AboutView from "@/components/site/AboutView";

const page = {
  title: "About Us",
  description:
    "Rebellion LLP is a technology services and product company founded in 2026 in Tamil Nadu, India. Meet the principles and practices behind TierraTrace and BluPay.",
  path: "/about",
};

export const metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <>
      <JsonLd graph={pageSchema({ ...page, name: page.title, type: "AboutPage" })} />
      <AboutView />
    </>
  );
}
