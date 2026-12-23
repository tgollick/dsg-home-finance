import { buildMetadata } from "@/lib/metadata";
import NavBar from "@/components/NavBar";
import ContactSection from "./_section/ContactSection";
import { Footer } from "../_sections/components/Footer";
import { BreadcrumbSchema } from "@/components/StructuredData";
import type { Metadata } from "next";

export const metadata: Metadata = buildMetadata({
  title:
    "Contact David | Book a Free Mortgage Consultation in Margate | DSG Home Finance",
  description:
    "Book a free, no-obligation mortgage consultation with David Gollick in Margate. Independent whole-of-market advice for first-time buyers, remortgages, buy-to-let and protection.",
  image: "/og-contact.jpg",
  path: "/contact",
});

export default function Contact() {
  return (
    <main className="w-full h-full">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <NavBar />
      <ContactSection />
      <Footer />
    </main>
  );
}

