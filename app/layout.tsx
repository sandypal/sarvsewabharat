import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";

// Hindi uses the same family; its files load only on pages that need them.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sarvsewabharat.org"),
  title: {
    default: "Sarv Sewa Sashktikarn Sangthan | NGO in India",
    template: "%s | Sarv Sewa Sashktikarn Sangthan",
  },
  description: "Sarv Sewa Sashktikarn Sangthan is a leading NGO in India dedicated to education, sports, health, and environmental initiatives. Join us in making a difference.",
  keywords: [
    "NGO India",
    "Education NGO",
    "Blood Donation India",
    "Tree Plantation NGO",
    "Women Empowerment",
    "Sarv Sewa Sashktikarn Sangthan",
    "SSSS NGO"
  ],
  authors: [{ name: "Sarv Sewa Sashktikarn Sangthan" }],
  creator: "Sarv Sewa Sashktikarn Sangthan",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sarvsewabharat.org",
    siteName: "Sarv Sewa Sashktikarn Sangthan",
    title: "Sarv Sewa Sashktikarn Sangthan | NGO in India",
    description: "Dedicated to empowering communities through education, sports, health, and environmental initiatives across India.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Participants at the Run for Sindhu 4.0 start line",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarv Sewa Sashktikarn Sangthan | NGO in India",
    description: "Dedicated to empowering communities through education, sports, health, and environmental initiatives across India.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-primary"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-NC52FS996Y"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-NC52FS996Y');
            `,
          }}
        />
      </body>
    </html>
  );
}
