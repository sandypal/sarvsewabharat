import type { Metadata } from "next";
import Link from "next/link";
import FundraiserForm from "@/components/forms/FundraiserForm";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import PageHero from "@/components/site/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Start a Fundraiser for an NGO in Punjab",
  description:
    "Raise money for students, blood donors or women's skills through your birthday, run, college or workplace. Make a donation link and share it on WhatsApp.",
  path: "/fundraise/",
});

const steps = [
  { title: "Name it and choose a cause", text: "Use your birthday, run, college or office team." },
  { title: "Share your link", text: "Send it to family and friends with a line about why the cause matters to you." },
  { title: "Friends donate on our website", text: "The money goes straight to Sarv Sewa. You never collect or hold it." },
  { title: "Ask us for the total", text: "Our team can see your fundraiser's name on each online donation." },
];

const link = "font-semibold text-primary underline underline-offset-4";

export default function FundraisePage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "Start a fundraiser", path: "/fundraise/" }]} />
      <PageHero title="Start a fundraiser" intro="Turn a birthday, a run or a college event into support for a cause you care about." />
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-20">
        <section>
          <h2 className="mb-5 text-3xl font-bold">Make your donation link</h2>
          <FundraiserForm />
        </section>
        <section>
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-6 space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <h2 className="mt-12 text-2xl font-bold">Before you share</h2>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            <li className="py-3">Please don&apos;t collect cash or take money into your own account for us.</li>
            <li className="py-3">Donations by UPI or bank transfer don&apos;t carry your fundraiser&apos;s name. Ask those donors to email us with it.</li>
            <li className="py-3">
              For help or your total, call <a href={site.phoneHref} className={link}>{site.phone}</a> or email{" "}
              <a href={`mailto:${site.email}?subject=My%20fundraiser`} className={link}>{site.email}</a>.
            </li>
            <li className="py-3">Raising money at work? See <Link href="/csr" className={link}>CSR partnerships</Link>.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
