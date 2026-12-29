import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/site/CtaBand";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { credentials, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Transparency",
  description:
    "Registration numbers for Sarv Sewa Sashktikarn Sangthan, including CSR-1, 12A, 80G and NGO Darpan, and how to request documents or raise a concern.",
  path: "/transparency/",
});

const link = "font-semibold text-primary underline underline-offset-4";

/** Add certificates, audited accounts, annual reports and the governing body here once the team supplies them. */
export default function TransparencyPage() {
  const details = [
    { label: "Name", value: site.name },
    { label: "Registered on", value: "14 May 2015" },
    ...credentials,
    { label: "Head office", value: site.address.join(", ") },
  ];

  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Transparency", path: "/transparency/" }]} />
      <PageHero title="Transparency" intro="Our registrations, and how to ask us for documents or raise a concern." />
      <div className="mx-auto max-w-3xl space-y-14 px-5 py-14 sm:px-6 lg:py-20">
        <section>
          <h2 className="text-3xl font-bold">Registration details</h2>
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {details.map((d) => (
              <div key={d.label} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-muted-foreground">{d.label}</dt>
                <dd className="font-semibold break-words">{d.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-3xl font-bold">Request a document</h2>
          <p className="mt-3 text-lg">
            Donors and CSR teams can email{" "}
            <a href={`mailto:${site.email}?subject=Document%20request`} className={link}>{site.email}</a> with the document they
            need and the name of their organisation.
          </p>
        </section>
        <section>
          <h2 className="text-3xl font-bold">Raise a concern</h2>
          <p className="mt-3 text-lg">
            If something about our work or a donation worries you, call <a href={site.phoneHref} className={link}>{site.phone}</a> or
            email <a href={`mailto:${site.email}?subject=Concern`} className={link}>{site.email}</a>. For a refund, see
            our <Link href="/refund" className={link}>refund policy</Link>.
          </p>
        </section>
      </div>
      <CtaBand title="Fund a project with us" text="Companies can support education, women's skills and blood donation.">
        <Button asChild size="lg"><Link href="/csr">CSR partnerships</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/donate">Donate</Link></Button>
      </CtaBand>
    </>
  );
}
