import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CsrForm from "@/components/forms/CsrForm";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { Button } from "@/components/ui/button";
import { csrProjects } from "@/lib/csr-projects";
import { pageMetadata } from "@/lib/seo";
import { credentials, site } from "@/lib/site";

const title = "CSR Partner NGO in Punjab, CSR-1 Registered | Sarv Sewa";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description:
      "Fund education, women's skills and blood donation projects with a CSR-1 registered NGO based in Ludhiana, Punjab. See programmes and request a proposal.",
    path: "/csr/",
    shareTitle: title,
  }),
  title: { absolute: title },
};

const steps = [
  { title: "Enquiry", text: "Tell us your focus area, location and budget range." },
  { title: "Proposal", text: "We send a scope, budget, timeline and the results we will measure." },
  { title: "Due diligence", text: "Your team reviews our registrations and the documents it needs." },
  { title: "Agreement", text: "Both sides sign the scope, payment schedule and reporting dates." },
  { title: "Delivery and reports", text: "We carry out the project and report on the agreed dates." },
];

const agreed = [
  "Budget and payment schedule",
  "Number of people the project will support",
  "Locations and timeline",
  "Progress and spending reports, and their dates",
  "Site visits and employee volunteering",
  "Consent for photos and stories",
];

const questions = [
  {
    q: "Is Sarv Sewa registered to receive CSR funds?",
    a: "Yes. Sarv Sewa Sashktikarn Sangthan is registered with the Ministry of Corporate Affairs under Form CSR-1, number CSR00111802. It is a society based in Ludhiana, Punjab.",
  },
  {
    q: "Which programmes can a company fund?",
    a: "Shiksha Sankalp for students, Shakti Sankalp for women's skills, and Sarv Sewa Life Savers for voluntary blood donation. Your CSR team should confirm that the programme fits your company's CSR policy.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on the location, the number of people and the length of the project. Share a budget range and we will propose a scope that fits it.",
  },
  {
    q: "Can we choose the location?",
    a: "Yes, tell us the district you have in mind. We will confirm whether we can deliver there before sending a proposal.",
  },
  {
    q: "Can our employees take part?",
    a: "Yes. Employees can volunteer at runs, blood donation camps, school visits and skills workshops.",
  },
];

export default function CsrPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: "CSR partnerships", path: "/csr/" }]} />
      <section className="bg-secondary">
        <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-6 lg:py-20">
          <p className="font-semibold text-primary">CSR partnerships</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Fund education, women&apos;s skills and health with a CSR-1 registered NGO
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg">
            We are a volunteer-led society based in Ludhiana, Punjab. Choose a programme and we will prepare a proposal for
            your budget and location.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg"><a href="#enquiry">Request a proposal</a></Button>
            <Button asChild size="lg" variant="outline"><a href="#programmes">See programmes</a></Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="registrations" className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
          <h2 id="registrations" className="text-2xl font-bold">Our registrations</h2>
          <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
            {credentials.map((c) => (
              <div key={c.label}>
                <dt className="text-sm text-muted-foreground">{c.label}</dt>
                <dd className="font-semibold break-words">{c.value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/transparency" className="mt-5 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
            Registrations and documents
          </Link>
        </div>
      </section>

      <section id="programmes" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-bold">Programmes you can fund</h2>
        <p className="mt-3 max-w-2xl text-lg">Each project gets its own scope, budget and targets before work begins.</p>
        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {csrProjects.map((p) => (
            <li key={p.slug} className="flex flex-col overflow-hidden rounded-xl border border-border">
              <Image src={p.img} alt="" placeholder="blur" sizes="(min-width: 64rem) 24rem, 100vw" className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm font-semibold text-primary">{p.area}</p>
                <h3 className="mt-1 text-2xl font-bold">{p.name}</h3>
                <p className="mt-2">{p.summary}</p>
                <h4 className="mt-5 font-semibold">Funding can cover</h4>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {p.funds.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <h4 className="mt-5 font-semibold">What we will measure</h4>
                <p className="mt-1">{p.reports}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
                  <Button asChild>
                    <Link href={`/csr?project=${p.slug}#enquiry`}>Fund this<span className="sr-only">: {p.name}</span></Link>
                  </Button>
                  <Link href={`/initiatives/${p.slug}`} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">
                    Learn more<span className="sr-only"> about {p.name}</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h2 className="text-3xl font-bold">How a partnership works</h2>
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
          </div>
          <div>
            <h2 className="text-3xl font-bold">What we agree in writing</h2>
            <ul className="mt-6 divide-y divide-border border-y border-border text-lg">
              {agreed.map((a) => <li key={a} className="py-3">{a}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="enquiry" className="mx-auto grid max-w-6xl scroll-mt-24 gap-12 px-5 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <h2 className="mb-5 text-3xl font-bold">Request a proposal</h2>
          <CsrForm projects={csrProjects.map((p) => ({ value: p.slug, label: `${p.name}: ${p.area.toLowerCase()}` }))} />
        </div>
        <aside>
          <h2 className="text-2xl font-bold">Prefer to talk?</h2>
          <p className="mt-3 text-lg">
            Call{" "}
            <a href={site.phoneHref} className="font-semibold text-primary underline underline-offset-4">{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}?subject=CSR%20partnership`} className="font-semibold break-words text-primary underline underline-offset-4">{site.email}</a>
          </p>
        </aside>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6 lg:py-20">
          <h2 className="text-3xl font-bold">Common questions</h2>
          <dl className="mt-6 divide-y divide-border border-y border-border">
            {questions.map(({ q, a }) => (
              <div key={q} className="py-5">
                <dt className="text-xl font-bold">{q}</dt>
                <dd className="mt-2 leading-7">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
