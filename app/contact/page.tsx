import BankInfoCard from "@/components/BankInfoCard";
import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/site/PageHero";
import SocialLinks from "@/components/site/SocialLinks";
import UpiCard from "@/components/site/UpiCard";
import { site } from "@/lib/site";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact us" intro="Ask about our programmes, partner with us, or bring an event to your district." />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-10 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-16">
        <section>
          <h2 className="mb-5 text-3xl font-bold">Send a message</h2>
          <ContactForm kind="contact" />
        </section>
        <section>
          <h2 className="text-3xl font-bold">Reach us directly</h2>
          <dl className="mt-4 divide-y divide-border border-y border-border text-lg">
            <div className="py-3">
              <dt className="text-base text-muted-foreground">Phone</dt>
              <dd><a href={site.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">{site.phone}</a></dd>
            </div>
            <div className="py-3">
              <dt className="text-base text-muted-foreground">Email</dt>
              <dd><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">{site.email}</a></dd>
            </div>
            <div className="py-3">
              <dt className="text-base text-muted-foreground">Address</dt>
              <dd>{site.address.map((line) => <span key={line} className="block">{line}</span>)}</dd>
            </div>
          </dl>
          <SocialLinks className="mt-5" />
        </section>
      </div>
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16">
          <h2 className="text-3xl font-bold">Donate offline</h2>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
            <UpiCard />
            <BankInfoCard />
          </div>
        </div>
      </section>
    </>
  );
}
