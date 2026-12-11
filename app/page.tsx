import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Waitlist } from "@/components/Waitlist";
import { About } from "@/components/About";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { Events } from "@/components/Events";
import { Membership } from "@/components/Membership";
import { Faqs } from "@/components/Faqs";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  alternateName: ["FreeRange Mobile Golf Simulator", "Mobile Mulligans"],
  logo: `${siteConfig.url}/brand/freerange-logo.png`,
  image: `${siteConfig.url}/opengraph-image`,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  priceRange: "$$",
  areaServed: { "@type": "City", name: "Kansas City" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kansas City",
    addressRegion: "MO",
    addressCountry: "US",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Waitlist />
        <About />
        <HowItWorks />
        <Pricing />
        <Events />
        <Membership />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
