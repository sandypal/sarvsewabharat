import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact Us",
    description: "Call +91 90563 33759, email or message Sarv Sewa Sashktikarn Sangthan in Giaspura, Ludhiana, Punjab, about donating, volunteering or CSR.",
    path: "/contact/",
    shareTitle: "Contact Us | Sarv Sewa Sashktikarn Sangthan",
    shareDescription: "Have questions or want to get involved? Reach out to us — call, email, or fill in our contact form.",
  }),
  keywords: [
    "Contact SSSS",
    "NGO India Contact",
    "Sarv Sewa Sashktikarn Sangthan Contact",
    "NGO Ludhiana",
    "NGO Punjab",
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
