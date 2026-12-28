import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "CSR enquiry sent",
    description: "Confirmation that your CSR enquiry was sent to Sarv Sewa Sashktikarn Sangthan.",
    path: "/csr/thank-you/",
  }),
  robots: { index: false, follow: true },
};

export default function CsrThankYouPage() {
  return (
    <>
      <PageHero title="Your enquiry has been sent" intro="Thank you. We'll contact you by phone or email to discuss the project." />
      <div className="mx-auto max-w-3xl px-5 py-12 text-center text-lg sm:px-6 lg:py-16">
        <p>
          Need to add something? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-primary underline underline-offset-4">{site.phone}</a> or email{" "}
          <a href={`mailto:${site.email}?subject=CSR%20partnership`} className="font-semibold text-primary underline underline-offset-4">{site.email}</a>
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <Button asChild><Link href="/transparency">Registrations and documents</Link></Button>
          <Button asChild variant="outline"><Link href="/initiatives">See initiatives</Link></Button>
        </div>
      </div>
    </>
  );
}
