import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Donate",
    description: "Support Sarv Sewa Sashktikarn Sangthan. Your donation funds education, health camps, blood donation drives, and women empowerment programs. 80G tax exemption available.",
    path: "/donate/",
    shareTitle: "Donate | Sarv Sewa Sashktikarn Sangthan",
    shareDescription: "Support students, blood donors and women learning new skills. Choose a cause and donate online, by UPI or by bank transfer.",
  }),
  keywords: [
    "Donate NGO India",
    "80G Tax Exemption Donation",
    "Support Education India",
    "Blood Donation Camp India",
    "Women Empowerment Donation",
    "Sarv Sewa Sashktikarn Sangthan Donate",
  ],
};

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
