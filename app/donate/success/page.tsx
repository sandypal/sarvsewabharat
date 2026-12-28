"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import CopyButton from "@/components/site/CopyButton";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const shareText = `I gave to ${site.name}. You can support students, blood donors and women learning new skills too: ${site.url}/donate/?utm_source=whatsapp&utm_medium=share&utm_campaign=donor`;

function TransactionId() {
  const txnid = useSearchParams().get("txnid");
  if (!txnid) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-secondary p-4">
      <p>
        Transaction ID <strong className="block break-all text-foreground">{txnid}</strong>
      </p>
      <CopyButton value={txnid} label="transaction ID" event="copy_transaction_id" />
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 sm:px-6 lg:py-20">
      <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Thank you for giving</h1>
      <p className="mt-4 text-lg">Your donation will support the cause you chose.</p>
      <Suspense fallback={null}>
        <TransactionId />
      </Suspense>

      <h2 className="mt-10 text-2xl font-bold">What happens next</h2>
      <ul className="mt-3 divide-y divide-border border-y border-border text-lg">
        <li className="py-3">Keep the transaction ID in case you need to ask us about this donation.</li>
        <li className="py-3">If you gave your PAN, we&apos;ll send your 80G receipt to the email address you entered.</li>
        <li className="py-3">
          Questions? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-primary underline underline-offset-4">{site.phone}</a> or email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-primary underline underline-offset-4">{site.email}</a>
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold">Ask a friend to give too</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/initiatives">See our initiatives</Link>
        </Button>
      </div>
    </div>
  );
}
