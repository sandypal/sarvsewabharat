import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.webp";
import { site } from "@/lib/site";

export default function Logo() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5">
      <Image src={logo} alt="" sizes="3.25rem" loading="eager" className="size-11 shrink-0 rounded-full sm:size-13" />
      <span className="text-[0.8125rem] font-bold leading-tight sm:text-base">
        Sarv Sewa <span className="block">Sashktikarn Sangthan</span>
        <span lang="hi" className="hidden text-xs font-medium text-muted-foreground sm:block">{site.tagline}</span>
      </span>
    </Link>
  );
}
