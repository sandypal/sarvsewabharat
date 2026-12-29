import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Donate to an NGO in Punjab, 80G Receipt",
    description: "Donate online, by UPI or by bank transfer to support students, blood donors and women's skills training. 80G receipt available when you give your PAN.",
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
