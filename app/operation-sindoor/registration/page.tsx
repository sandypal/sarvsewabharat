import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Operation Sindoor team registration",
  robots: { index: false, follow: true },
};

/*
 * The old form reported success without saving anything, so it is offline.
 * It is kept in components/registration/ until it has a backend.
 */
export default function RegistrationPage() {
  return (
    <>
      <PageHero title="Online team registration is closed" intro="Operation Sindoor 2.0 was held in October 2026. To ask about the next tournament, contact our coordinator." />
      <div className="mx-auto max-w-6xl px-5 py-10 text-lg sm:px-6 lg:py-16">
        <p className="max-w-2xl leading-relaxed">
          If you filled in the form on this page before, please call us to confirm that we have your team&apos;s details.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild><a href={site.phoneHref}>Call {site.phone}</a></Button>
          <Button asChild variant="outline"><Link href="/events/operation-sindoor-2">About the tournament</Link></Button>
        </div>
      </div>
    </>
  );
}
