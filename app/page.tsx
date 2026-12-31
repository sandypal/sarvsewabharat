import type { Metadata } from "next";
import Link from "next/link";
import logo from "@/assets/images/logo.webp";
import CsrBand from "@/components/home/CsrBand";
import Programs from "@/components/home/Programs";
import Hero from "@/components/home/Hero";
import PhotoStrip from "@/components/home/PhotoStrip";
import RecentEvents from "@/components/home/RecentEvents";
import WhoWeAre from "@/components/home/WhoWeAre";
import CtaBand from "@/components/site/CtaBand";
import JsonLd from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { languageAlternates } from "@/lib/languages";
import { pageMetadata } from "@/lib/seo";
import { site, socials } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sarv Sewa Sashktikarn Sangthan: NGO in Ludhiana, Punjab",
    description: "A volunteer-led NGO in Ludhiana, Punjab, supporting students, blood donors and women learning new skills. CSR-1, 12A and 80G registered. Donate or volunteer.",
    path: "/",
    languages: languageAlternates,
    shareTitle: "Sarv Sewa Sashktikarn Sangthan: NGO in Ludhiana, Punjab",
    shareDescription: "Empowering communities through education, sports, health, and environmental initiatives across India. Join us in making a difference.",
  }),
  title: { absolute: "Sarv Sewa Sashktikarn Sangthan: NGO in Ludhiana, Punjab" },
  keywords: [
    "NGO India",
    "Sarv Sewa Sashktikarn Sangthan",
    "Education NGO India",
    "Blood Donation NGO",
    "Women Empowerment India",
    "Run For Sindhu Marathon",
    "Operation Sindoor Cricket Cup",
    "Shiksha Sankalp",
    "SSSS NGO",
    "Donate to NGO India",
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "NGO",
              "@id": `${site.url}/#organization`,
              name: site.name,
              alternateName: ["Sarv Sewa", "SSSS"],
              url: `${site.url}/`,
              logo: `${site.url}${logo.src}`,
              foundingDate: "2015-05-14",
              telephone: site.phone,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "House No 708, Street No 18, Ambedkar Nagar, Giaspura",
                addressLocality: "Ludhiana",
                addressRegion: "Punjab",
                postalCode: "141016",
                addressCountry: "IN",
              },
              sameAs: socials.map((s) => s.href),
            },
            {
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              name: site.name,
              url: `${site.url}/`,
              publisher: { "@id": `${site.url}/#organization` },
            },
          ],
        }}
      />
      <Hero />
      <WhoWeAre />
      <Programs />
      <CsrBand />
      <RecentEvents />
      <PhotoStrip />
      <CtaBand title="Be part of the change" text="Support a cause with a donation, or give a few hours of your time.">
        <Button asChild size="lg">
          <Link href="/donate">Donate now</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/volunteer">Become a volunteer</Link>
        </Button>
      </CtaBand>
    </>
  );
}
