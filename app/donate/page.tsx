import Link from "next/link";
import BankInfoCard from "@/components/BankInfoCard";
import DonateForm, { type Impacts } from "@/components/forms/DonateForm";
import UpiCard from "@/components/site/UpiCard";
import { activeCampaign } from "@/lib/campaigns";
import { causes } from "@/lib/causes";
import { site } from "@/lib/site";

const questions = [
  {
    q: "How do I get an 80G receipt?",
    a: "Tick “I want an 80G tax receipt” and enter your PAN. For a UPI or bank donation, email us your name, transaction ID and PAN. Whether you can claim a deduction depends on your tax regime and the legal limits, so check with your tax adviser.",
  },
  {
    q: "Is it safe to pay here?",
    a: "You pay on Easebuzz, our payment gateway. We never ask for your card number, PIN or OTP by phone or message.",
  },
  {
    q: "What if I made a mistake or was charged twice?",
    a: "Contact us within 7 days with your transaction ID. We review each request, and approved refunds go back to the way you paid within 10 to 15 business days.",
  },
  {
    q: "Where does my donation go?",
    a: "To the cause you choose on the form. You can read what each cause does before you give.",
  },
];

/** Read on the server, so unpublished campaigns never reach the browser. */
const impacts: Impacts = Object.fromEntries(
  causes.flatMap((c) => {
    const campaign = activeCampaign(c.value);
    return campaign ? [[c.value, campaign.gifts]] : [];
  }),
);

export default function DonatePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-7 sm:px-6 lg:py-12">
      <h1 className="text-4xl font-bold leading-tight lg:text-5xl">Donate</h1>
      <p className="mt-1 max-w-2xl text-lg">Your donation goes to {site.name}, for the cause you choose.</p>
      <div className="mt-6 grid gap-12 lg:mt-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <DonateForm impacts={impacts} />
        <aside className="space-y-6">
          <h2 className="text-2xl font-bold">Or give by UPI or bank</h2>
          <UpiCard />
          <BankInfoCard />
          <p className="text-base">
            For a UPI or bank donation, email us your name and transaction ID so we can match it. Include your PAN if you
            want an 80G receipt.
          </p>
          <section>
            <h2 className="text-xl font-bold">What each cause does</h2>
            <ul className="mt-2 divide-y divide-border border-y border-border">
              {causes.map((c) => (
                <li key={c.value} className="py-3">
                  <Link href={c.href} className="font-semibold text-primary underline underline-offset-4">
                    {c.label.split(":")[0]}
                  </Link>
                  <p>{c.supports}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-bold">Need help?</h2>
            <p>
              Call <a className="font-semibold text-primary underline underline-offset-4" href={site.phoneHref}>{site.phone}</a> or email{" "}
              <a className="font-semibold text-primary underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </section>
        </aside>
      </div>
      <section className="mt-14 max-w-3xl lg:mt-20">
        <h2 className="text-3xl font-bold">Questions donors ask</h2>
        <dl className="mt-5 divide-y divide-border border-y border-border">
          {questions.map(({ q, a }) => (
            <div key={q} className="py-5">
              <dt className="text-xl font-bold">{q}</dt>
              <dd className="mt-2 leading-7">{a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          Read the full <Link href="/refund" className="font-semibold text-primary underline underline-offset-4">refund policy</Link>.
        </p>
      </section>
    </div>
  );
}
