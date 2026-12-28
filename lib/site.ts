export const site = {
  name: "Sarv Sewa Sashktikarn Sangthan",
  tagline: "एक कदम मानवता की ओर",
  url: "https://sarvsewabharat.org",
  phone: "+91 90563 33759",
  phoneHref: "tel:+919056333759",
  whatsappHref: "https://wa.me/919056333759",
  email: "info@sarvsewabharat.org",
  address: ["House No 708, Street No 18, Ambedkar Nagar", "Giaspura, Ludhiana 141016, Punjab, India"],
};

/**
 * Only add a registration here once you have the certificate to hand.
 * Every entry is shown on the homepage, donate page and footer.
 */
export const registrations = [
  { id: "society", title: "Registered NGO", text: "Societies Registration Act, 1860. Reg. No. 20150018393/67" },
  { id: "80g", title: "80G tax exempt", text: "Donations are eligible for an 80G tax deduction" },
  { id: "12a", title: "12A registered", text: "Under Section 12A of the Income Tax Act" },
  { id: "csr", title: "CSR-1 registered", text: "Ministry of Corporate Affairs, CSR00111802" },
] as const;

/** Shown on the CSR and transparency pages. Check each number against its certificate. */
export const credentials = [
  { label: "CSR-1 registration", value: "CSR00111802" },
  { label: "Society registration", value: "20150018393/67" },
  { label: "NGO Darpan ID", value: "PB/2020/0254079" },
  { label: "12A registration", value: "AAXAS8721JE2026101" },
  { label: "80G registration", value: "AAXAS8721JE2026102" },
];

export const bank = {
  accountName: "SARV SEWA SASHKTIKARN SANGTHAN",
  bankName: "AU Small Finance Bank",
  accountNumber: "2501239279094770",
  ifsc: "AUBL0002392",
};

export const upi = {
  id: "SARVSEWASASHKTIKARNSANGTHAN5213@aubank",
  qrImage: "/qr-code.jpg.png",
  /** Exactly what the bank-issued QR contains. It is signed, so do not edit it or add an amount. */
  link: "upi://pay?pa=SARVSEWASASHKTIKARNSANGTHAN5213@aubank&orgid=159765&pn=SARV%20SEWA%20SASHKTIKARN%20SANGTHAN&mode=16&purpose=00&mc=5511&sign=MEUCIQDC/EjGKE6ihEsijg8g5dfZveRb0tS/HgDKmc5C3psL0QIgJWHX2c7o+PKWH3xDyE/6hm47VT/36EdtYBAmeo5JBt4=",
};

export const yearsOfService = new Date().getFullYear() - 2014;

export const stats = [
  { value: "12,426", label: "Volunteers" },
  { value: "341", label: "Districts reached" },
  { value: "134+", label: "Events completed" },
  { value: String(yearsOfService), label: "Years of service" },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/sarvsewa4bharat/" },
  { name: "Facebook", href: "https://www.facebook.com/SarvSewaSashaktikaranSangathan" },
  { name: "Twitter", href: "https://twitter.com/sarvsewa4bharat" },
];
