"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";

const about = [
  { name: "Our story", href: "/about" },
  { name: "Founder's message", href: "/founders-message" },
];
const links = [
  { name: "Initiatives", href: "/initiatives" },
  { name: "CSR", href: "/csr" },
  { name: "Events", href: "/events" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<"about" | "menu" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  /** Over the homepage photo the bar floats; everywhere else it is solid. */
  const floating = pathname === "/" && !scrolled && open !== "menu";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      header.current?.querySelector<HTMLElement>(`[aria-controls="${open}-nav"]`)?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (active: boolean) =>
    `inline-flex min-h-11 items-center text-sm font-semibold ${
      active ? "text-primary" : "hover:text-primary"
    }`;
  const item = (link: { name: string; href: string }, className: string) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={isActive(link.href) ? "page" : undefined}
      onClick={() => setOpen(null)}
      className={className}
    >
      {link.name}
    </Link>
  );

  return (
    <header ref={header} className={`sticky top-0 z-40 h-20 ${floating ? "" : "bg-background shadow-md"}`}>
      <div
        className={`mx-auto flex h-20 items-center justify-between gap-3 px-4 sm:px-6 ${
          floating
            ? "max-w-[calc(100%-1.25rem)] translate-y-2.5 rounded-xl bg-white/85 backdrop-blur-md sm:translate-y-5 xl:max-w-[80rem]"
            : "max-w-[80rem]"
        }`}
      >
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={open === "about"}
              aria-controls="about-nav"
              onClick={() => setOpen(open === "about" ? null : "about")}
              className={`cursor-pointer gap-1 ${linkClass(about.some((l) => isActive(l.href)))}`}
            >
              About <ChevronDown className="size-4" aria-hidden />
            </button>
            {open === "about" && (
              <div id="about-nav" className="absolute left-0 top-full flex min-w-56 flex-col rounded-md border border-border bg-background py-2 shadow-lg">
                {about.map((l) => item(l, "px-4 py-2.5 text-sm font-medium hover:bg-muted"))}
              </div>
            )}
          </div>
          {links.map((l) => item(l, linkClass(isActive(l.href))))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href="/volunteer">Volunteer</Link>
          </Button>
          <Button asChild>
            <Link href="/donate">Donate</Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center lg:hidden"
            aria-label={open === "menu" ? "Close menu" : "Open menu"}
            aria-expanded={open === "menu"}
            aria-controls="menu-nav"
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            {open === "menu" ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {open === "menu" && (
        <nav id="menu-nav" aria-label="Main" className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-b border-border bg-background px-5 pb-6 pt-2 shadow-lg lg:hidden">
          {[...about, ...links, { name: "Volunteer", href: "/volunteer" }].map((l) =>
            item(l, `flex min-h-12 items-center border-b border-border font-medium ${isActive(l.href) ? "text-primary" : ""}`),
          )}
        </nav>
      )}
    </header>
  );
}
