import { buildMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/StructuredData";
import NavBar from "@/components/NavBar";
import Hero from "./_sections/Hero";
import MortgageCalculator from "../_sections/components/MortgageCalculator";
import PopularProducts from "./_sections/PopularProducts";
import WhyDavid from "./_sections/WhyDavid";
import Reviews from "./_sections/Reviews";
import ExplainProcess from "./_sections/ExplainProcess";
import FAQ from "./_sections/FAQ";
import CTA from "./_sections/CTA";
import { Footer } from "../_sections/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = buildMetadata({
  title:
    "Mortgage Advice in Margate & Thanet | First-Time Buyer, Remortgage, Buy-to-Let",
  description:
    "Expert mortgage advice in Margate from David Gollick. First-time buyer mortgages, remortgages, buy-to-let and equity release. Access to 10,000+ products across 50+ lenders.",
  image: "/og-mortgages.jpg",
  path: "/mortgages",
});

export default function Mortgages() {
  return (
    <main className="w-full flex flex-col items-center border-none">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Mortgages", path: "/mortgages" },
        ]}
      />
      <NavBar />
      <Hero />
      <div className="w-full bg-white px-4 sm:px-6 pt-2 pb-4 sm:pb-6">
        <MortgageCalculator className="-mt-12 sm:-mt-16 lg:-mt-20" />
      </div>
      <PopularProducts />
      <Reviews />
      <WhyDavid />
      <ExplainProcess />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

