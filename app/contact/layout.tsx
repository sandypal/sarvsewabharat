import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact Us",
    description: "Get in touch with Sarv Sewa Sashktikarn Sangthan. Call us at +91-90563-33759 or email info@sarvsewabharat.org. Located at House No- 708, Street No 18, Ambedkar Nagar, Giaspura, Ludhiana - 141016, Punjab, India.",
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
