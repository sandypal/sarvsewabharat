"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import UpiCard from "@/components/site/UpiCard";
import { Button } from "@/components/ui/button";
import { useLastDonation } from "@/lib/last-donation";
import { site } from "@/lib/site";

function TransactionId() {
  const txnid = useSearchParams().get("txnid");
  if (!txnid) return null;
  return (
    <p className="mt-4 text-lg">
      Transaction ID: <strong className="break-all text-foreground">{txnid}</strong>
    </p>
  );
}

export default function FailPage() {
  const last = useLastDonation();

  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-5 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Payment not completed</h1>
        <p className="mt-4 text-lg">
          {last ? "Try again with the same cause and amount, or give by UPI instead." : "Try again, or give by UPI instead."}
        </p>
        <Suspense fallback={null}>
          <TransactionId />
        </Suspense>
        <Button asChild size="lg" className="mt-6">
          <Link href={last ? `/donate?${last}` : "/donate"}>Try again</Link>
        </Button>
        <h2 className="mt-10 text-xl font-bold">Did money leave your account?</h2>
        <p className="mt-2">
          Call <a href={site.phoneHref} className="font-semibold text-primary underline underline-offset-4">{site.phone}</a> with the
          transaction ID before you pay again.
        </p>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-bold">Give by UPI</h2>
        <UpiCard />
      </div>
    </div>
  );
}
