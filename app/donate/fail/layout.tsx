import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Payment not completed | Sarv Sewa",
    description: "Donation status page for Sarv Sewa Sashktikarn Sangthan.",
    path: "/donate/fail/",
  }),
  robots: { index: false, follow: true },
};

export default function StatusLayout({ children }: { children: React.ReactNode }) {
  return children;
}
