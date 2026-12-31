import Link from "next/link";
import GrowthBar from "@/components/initiatives/GrowthBar";
import { Button } from "@/components/ui/button";
import { percentRaised, type Campaign } from "@/lib/campaigns";
import { causes, isCause } from "@/lib/causes";
import { site } from "@/lib/site";
import { formatDay, rupees } from "@/lib/utils";

const amounts = [500, 1000, 2500, 5000];

/** Donation link for an initiative. Without its own cause, the donor chooses one on the donate page. */
export function donateHref(slug: string, amount?: number) {
  const params = new URLSearchParams();
  if (isCause(slug)) params.set("cause", slug);
  if (amount) params.set("amount", String(amount));
  return params.size ? `/donate?${params}` : "/donate";
}

export default function DonationCard({ slug, name, campaign, csr }: { slug: string; name: string; campaign?: Campaign; csr: boolean }) {
  const pageUrl = `${site.url}/initiatives/${slug}/?utm_source=whatsapp&utm_medium=share&utm_campaign=${slug}`;
  const share = `https://wa.me/?text=${encodeURIComponent(`${campaign ? `${campaign.need}. ` : ""}Support ${name}: ${pageUrl}`)}`;
  const supports = causes.find((c) => c.value === slug)?.supports;

  return (
    <section aria-labelledby="give" className="rounded-xl rounded-tl-[3rem] rounded-br-[3rem] bg-secondary p-6 sm:p-7">
      {campaign ? (
        <>
          {campaign.draft && (
            <p className="mb-4 rounded-md bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-950!">
              Sample figures. Only visible in the development preview.
            </p>
          )}
          <h2 id="give" className="text-xl font-bold">{campaign.need}</h2>
          <p className="mt-4 text-foreground!">
            <span className="block text-4xl font-bold leading-tight tabular-nums text-primary">{rupees(campaign.raised)}</span>
            raised of {rupees(campaign.goal)}
          </p>
          <div className="mt-3"><GrowthBar percent={percentRaised(campaign)} /></div>
          <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
            <Fact label="of goal">{percentRaised(campaign)}%</Fact>
            <Fact label={campaign.donors === 1 ? "donor" : "donors"}>{campaign.donors.toLocaleString("en-IN")}</Fact>
            <Fact label="last day">{formatDay(campaign.endDate, "short")}</Fact>
          </dl>
          <ul className="mt-5 space-y-2">
            {campaign.gifts.map((g) => (
              <li key={g.amount}>
                <Link href={donateHref(slug, g.amount)} className="flex min-h-14 items-center gap-4 rounded-md border border-input bg-background px-4 py-2 hover:border-primary">
                  <span className="min-w-16 text-lg font-bold tabular-nums text-primary">{rupees(g.amount)}</span>
                  <span className="text-sm">{g.impact}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h2 id="give" className="text-2xl font-bold">Support {name}</h2>
          <p className="mt-2">{supports ?? "You can choose which of our causes to support on the next page."}</p>
          <ul className="mt-5 grid grid-cols-2 gap-2">
            {amounts.map((a) => (
              <li key={a}>
                <Link href={donateHref(slug, a)} aria-label={`Donate ${rupees(a)}`} className="flex min-h-14 items-center justify-center rounded-md border border-input bg-background text-lg font-bold tabular-nums text-primary hover:border-primary">
                  {rupees(a)}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-4 grid gap-3">
        <Button asChild size="lg"><Link href={donateHref(slug)}>{campaign ? "Donate" : "Donate another amount"}</Link></Button>
        <Button asChild variant="outline"><a href={share} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></Button>
      </div>
      <p className="mt-4 text-sm">
        80G receipt available when you give your PAN.
        {campaign && ` Totals updated ${formatDay(campaign.updated)}.`}
      </p>
      <p className="mt-3 border-t border-green-200 pt-3 text-sm">
        Birthday, run or college event?{" "}
        <Link href="/fundraise" className="font-semibold text-primary underline underline-offset-4">Start a fundraiser</Link>
      </p>
      {csr && (
        <p className="mt-3 border-t border-green-200 pt-3 text-sm">
          Giving as a company?{" "}
          <Link href={`/csr?project=${slug}#enquiry`} className="font-semibold text-primary underline underline-offset-4">Fund this through CSR</Link>
        </p>
      )}
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-lg font-bold tabular-nums">{children}</dd>
    </div>
  );
}
