import type { Metadata } from "next";
import AboutView from "@/components/site/AboutView";

const BASE_URL = "https://rebellionllp.com";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Rebellion is a technology services and product company founded in 2023 in Tamil Nadu, India, working across fintech, climate, blockchain, payments and research.",
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
};

export default function AboutPage() {
  return <AboutView />;
}
