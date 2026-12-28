import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CsrBand() {
  return (
    <section className="px-5 pt-20 sm:px-6 lg:pt-28">
      <div className="on-dark mx-auto grid max-w-[80rem] items-center gap-8 rounded-xl rounded-tl-[4rem] rounded-br-[4rem] bg-deep px-6 py-12 text-white sm:px-12 lg:grid-cols-[1.6fr_1fr] lg:py-16">
        <div>
          <h2 className="text-3xl font-bold lg:text-4xl">Looking for a CSR partner?</h2>
          <p className="mt-3 max-w-2xl text-lg">
            Fund student education, women&apos;s skills or blood donation with a CSR-1 registered NGO in Punjab.
            Registration number CSR00111802.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Button asChild size="lg"><Link href="/csr#enquiry">Request a proposal</Link></Button>
          <Button asChild size="lg" variant="outlineOnDark"><Link href="/csr">CSR programmes</Link></Button>
        </div>
      </div>
    </section>
  );
}
