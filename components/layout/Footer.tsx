import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.webp";
import Registrations from "@/components/site/Registrations";
import SocialLinks from "@/components/site/SocialLinks";
import { languages, languagesReviewed } from "@/lib/languages";
import { site } from "@/lib/site";

const groups = [
  {
    title: "Important links",
    links: [
      { name: "About us", href: "/about" },
      { name: "Founder's message", href: "/founders-message" },
      { name: "Initiatives", href: "/initiatives" },
      { name: "Events", href: "/events" },
      { name: "Run for Sindhu", href: "/run-for-sindhu" },
      { name: "Gallery", href: "/gallery" },
      { name: "Transparency", href: "/transparency" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { name: "Donate", href: "/donate" },
      { name: "Start a fundraiser", href: "/fundraise" },
      { name: "CSR partnerships", href: "/csr" },
      { name: "Volunteer", href: "/volunteer" },
      { name: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    links: [
      { name: "Terms and conditions", href: "/terms" },
      { name: "Privacy policy", href: "/privacy" },
      { name: "Refund policy", href: "/refund" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border text-sm">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr_2fr_1.2fr]">
        <div>
          <Image src={logo} alt="" sizes="4rem" className="size-16 rounded-full" />
          <p className="mt-3 text-base font-semibold">{site.name}</p>
          <p lang="hi" className="text-muted-foreground">{site.tagline}</p>
          <SocialLinks className="mt-5" />
          {languagesReviewed && (
            <ul className="mt-3 flex gap-5">
              {(["hi", "pa"] as const).map((code) => (
                <li key={code}>
                  <Link href={languages[code].path} lang={code} hrefLang={code} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">{languages[code].name}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="text-base font-semibold">{g.title}</h2>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-9 items-center font-medium text-muted-foreground hover:text-primary">{l.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="font-medium text-muted-foreground">
          <h2 className="text-base font-semibold text-foreground">Head office</h2>
          <address className="mt-3 not-italic leading-6">
            {site.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <a href={site.phoneHref} className="mt-2 flex min-h-9 items-center hover:text-primary">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex min-h-9 items-center hover:text-primary">{site.email}</a>
          </address>
          <Registrations className="mt-3" />
        </div>
      </div>
      <div className="on-dark bg-black text-white">
        <div className="mx-auto flex max-w-[80rem] flex-wrap justify-center gap-x-6 gap-y-1 px-5 pb-20 pt-4 text-center sm:justify-between sm:px-6 sm:pb-4 sm:pr-28 min-[90rem]:pr-6">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>
            Website by{" "}
            <a href="https://hiresandeep.vercel.app/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Icodehub Technologies</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
