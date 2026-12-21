import type { Metadata, Viewport } from "next";
import { Cairo, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers/app-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CLINIC, SITE_URL } from "@/lib/site-config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0C4F4D",
  width: "device-width",
  initialScale: 1,
};

// FIXED: metadataBase points to production domain (never localhost:3000) & clean title template
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dentist in Nasr City · Dentivilla Dental Clinic",
    template: "%s | Dentivilla",
  },
  description:
    "Cosmetic and restorative dentistry that keeps your natural teeth. Written plan with fixed pricing in EGP before treatment. Open Saturday to Thursday until 10 PM.",
  keywords: [
    "Dentivilla",
    "dentist Cairo",
    "dental clinic Nasr City",
    "aesthetic dentistry",
    "restorative dentistry",
    "porcelain veneers Cairo",
    "dental implants Nasr City",
    "Dr. Mohamed Yasser El-Gebaly",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Dentivilla Dental Clinic",
    title: "Dentivilla Dental Clinic — Aesthetic & Restorative Dentistry in Nasr City",
    description:
      "A smile that looks like you, on your best day. Written treatment plans, digital diagnostics, and calm care until 10 PM.",
    images: [
      {
        url: "/images/clinic-interior.jpg",
        width: 1200,
        height: 675,
        alt: "Dentivilla Dental Clinic interior in Nasr City, Cairo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dentivilla Dental Clinic · Nasr City, Cairo",
    description:
      "Aesthetic & restorative dentistry by Dr. Mohamed Yasser El-Gebaly. Book online in 2 minutes.",
    images: ["/images/clinic-interior.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: `${CLINIC.brand} Dental Clinic`,
    url: SITE_URL,
    image: `${SITE_URL}/images/clinic-interior.jpg`,
    telephone: "+201132081093",
    email: CLINIC.email,
    priceRange: "EGP",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Medical Center 3, 3 Abu Dawood El-Zahery St., off Mostafa El-Nahhas St.",
      addressLocality: "Nasr City",
      addressRegion: "Cairo",
      addressCountry: "EG",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "14:00",
        closes: "22:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: CLINIC.doctorName,
      jobTitle: "Aesthetic & Restorative Dentist",
    },
    sameAs: [CLINIC.instagram, CLINIC.facebook],
  };

  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${jakarta.variable} ${playfair.variable} ${cairo.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--forest)] focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
