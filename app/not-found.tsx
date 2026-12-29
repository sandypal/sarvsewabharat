import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

const links = [
  { name: "Initiatives", href: "/initiatives" },
  { name: "Events", href: "/events" },
  { name: "CSR partnerships", href: "/csr" },
  { name: "Volunteer", href: "/volunteer" },
  { name: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <>
      <PageHero title="We can't find that page" intro="The link may be old or mistyped. Try one of these instead." />
      <div className="mx-auto max-w-xl px-5 py-12 sm:px-6 lg:py-16">
        <ul className="divide-y divide-border border-y border-border">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex min-h-14 items-center text-lg font-semibold text-primary underline underline-offset-4">{l.name}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild><Link href="/">Go to the homepage</Link></Button>
          <Button asChild variant="outline"><Link href="/donate">Donate</Link></Button>
        </div>
      </div>
    </>
  );
}
