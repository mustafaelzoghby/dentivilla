import type { Metadata } from "next";
import { HomePageClient } from "@/components/home-page-client";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: "Dentist in Nasr City · Dentivilla Dental Clinic",
  },
  description:
    "Cosmetic and restorative dentistry that keeps your natural teeth. Written plan with fixed pricing in EGP before treatment. Open until 10 PM.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
