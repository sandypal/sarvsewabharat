import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/site/PageHero";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Volunteer",
  description: "Volunteer with Sarv Sewa Sashktikarn Sangthan at runs, blood donation camps, school visits and skills workshops.",
  path: "/volunteer/",
});

export default function VolunteerPage() {
  return (
    <>
      <PageHero title="Volunteer with us" intro="Tell us where you are and what interests you. A coordinator will get in touch." />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-10 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-16">
        <ContactForm kind="volunteer" />
        <aside>
          <h2 className="text-2xl font-bold">What volunteers do</h2>
          <ul className="mt-3 divide-y divide-border border-y border-border text-lg">
            <li className="py-3">Help runners at the Run for Sindhu marathon</li>
            <li className="py-3">Give blood, or connect donors with patients</li>
            <li className="py-3">Collect and hand out books and study material</li>
            <li className="py-3">Support skills workshops for women</li>
          </ul>
          <p className="mt-5">
            Prefer to talk? Call{" "}
            <a href={site.phoneHref} className="font-semibold text-primary underline underline-offset-4">{site.phone}</a>
          </p>
        </aside>
      </div>
    </>
  );
}
