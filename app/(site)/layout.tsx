import Menu from "@/components/site/Menu";
import Footer from "@/components/site/Footer";
import ContactDrawer from "@/components/site/ContactDrawer";
import Motion from "@/components/site/Motion";
import JsonLd from "@/components/site/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Motion>
      <JsonLd graph={[organizationSchema, websiteSchema]} />
      <div className="site min-h-screen overflow-x-clip">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-rb focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Menu />
        <main id="content">{children}</main>
        <Footer />
        <ContactDrawer />
      </div>
    </Motion>
  );
}
